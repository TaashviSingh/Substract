import os
import json
import urllib.request
import urllib.error
from http.server import HTTPServer, SimpleHTTPRequestHandler
import re

# Gmail scopes constant — only used when /api/gmail is called
GMAIL_SCOPES = ['https://www.googleapis.com/auth/gmail.readonly']

def get_gmail_service():
    """Lazy-loads Google auth libraries and returns an authenticated Gmail service.
    OAuth browser flow only triggers if no valid token exists.
    """
    # Imported here so the server starts up without needing Google libraries installed
    from google.oauth2.credentials import Credentials
    from google_auth_oauthlib.flow import InstalledAppFlow
    from google.auth.transport.requests import Request
    from googleapiclient.discovery import build

    creds = None
    if os.path.exists('token.json'):
        creds = Credentials.from_authorized_user_file('token.json', GMAIL_SCOPES)
    if not creds or not creds.valid:
        if creds and creds.expired and creds.refresh_token:
            creds.refresh(Request())
        else:
            flow = InstalledAppFlow.from_client_secrets_file('credentials.json', GMAIL_SCOPES)
            creds = flow.run_local_server(port=8080, open_browser=True)
        with open('token.json', 'w') as token:
            token.write(creds.to_json())
    return build('gmail', 'v1', credentials=creds)

_firebase_app_initialized = False

def get_firestore_subscriptions():
    """Lazy-loads firebase_admin, initializes once, and returns all docs from
    the 'subscriptions' Firestore collection as a list of dicts.
    Falls back to an empty list and prints an error if anything fails.
    """
    global _firebase_app_initialized
    try:
        import firebase_admin
        from firebase_admin import credentials, firestore

        if not _firebase_app_initialized:
            cred = credentials.Certificate('firebase-key.json')
            firebase_admin.initialize_app(cred)
            _firebase_app_initialized = True

        db = firestore.client()
        docs = db.collection('subscriptions').stream()
        subs = []
        for doc in docs:
            data = doc.to_dict()
            # Normalise field names so the AI prompt is consistent
            subs.append({
                'name':  data.get('name', doc.id),
                'cost':  float(data.get('cost', data.get('amt', data.get('amount', 0)))),
                'plan':  data.get('plan', ''),
                'usage': data.get('usage', data.get('cat', '')),
            })
        return subs
    except Exception as e:
        print(f"[Firestore] Error fetching subscriptions: {e}")
        return []

# Load .env.local manually
env_var = {}
if os.path.exists('.env.local'):
    with open('.env.local', 'r') as f:
        for line in f:
            if '=' in line and not line.strip().startswith('#'):
                key, val = line.split('=', 1)
                env_var[key.strip()] = val.strip().strip("'\"")

OPENAI_API_KEY = env_var.get('OPENAI_API_KEY')

class APIServerHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization')
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(200, "ok")
        self.end_headers()

    def do_POST(self):
        if self.path == '/api/chat':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            data = json.loads(post_data)
            messages = data.get('messages', [])

            if not OPENAI_API_KEY:
                self.send_response(500)
                self.end_headers()
                self.wfile.write(json.dumps({'error': 'OPENAI_API_KEY not found in .env.local'}).encode())
                return

            # Fetch live subscription data from Firestore
            subs_data = get_firestore_subscriptions()
            if subs_data:
                subs_json = json.dumps(subs_data)
                total_spend = sum(float(s.get('cost', 0)) for s in subs_data)
                spend_line = f"Total monthly spend: ${total_spend:.2f}."
            else:
                subs_json = "[]"
                spend_line = "(Subscription data unavailable — Firestore could not be reached.)"

            system_prompt = {
                "role": "system",
                "content": f"""You are Substract, an elite financial AI Agent and proactive concierge for Rahul.

Here is Rahul's current subscription data (live from database):
{subs_json}

{spend_line}

IMPORTANT: You MUST respond with valid JSON only. The format is:
{{"text": "your conversational response here", "action": null}}

When the user asks you to PERFORM an action (cancel, split/group, snooze, archive, show insights, start check-in), set the "action" field:
- Cancel a sub: {{"type":"cancel","sub":"Netflix"}}
- Split/group a sub: {{"type":"create_group","sub":"Spotify"}}
- Snooze a sub: {{"type":"snooze","sub":"Disney+"}}
- Archive a sub: {{"type":"archive","sub":"FitnessPro"}}
- Show spending insights: {{"type":"show_insights"}}
- Start monthly check-in: {{"type":"start_checkin"}}
- Open subscription detail: {{"type":"open_detail","sub":"Adobe CC"}}

Use the exact subscription name from the data above. If no action is needed (just chatting or answering questions), set action to null.

Be concise, helpful, and proactive. Use emoji occasionally. When performing actions, confirm what you're about to do in the text field."""
            }

            # Map our frontend {from:'user', text:'...'} to OpenAI format
            openai_messages = [system_prompt]
            for m in messages[-10:]: # last 10
                role = "assistant" if m.get('from') == 'ai' else "user"
                openai_messages.append({"role": role, "content": m.get('text', '')})

            payload = json.dumps({
                "model": "gpt-4o-mini",
                "messages": openai_messages,
                "response_format": {"type": "json_object"}
            }).encode('utf-8')

            req = urllib.request.Request('https://api.openai.com/v1/chat/completions', data=payload)
            req.add_header('Content-Type', 'application/json')
            req.add_header('Authorization', f'Bearer {OPENAI_API_KEY}')

            try:
                with urllib.request.urlopen(req) as response:
                    result = json.loads(response.read().decode('utf-8'))
                    ai_raw = result['choices'][0]['message']['content']
                    
                    # Parse structured JSON response
                    try:
                        parsed = json.loads(ai_raw)
                        ai_text = parsed.get('text', ai_raw)
                        action = parsed.get('action', None)
                    except json.JSONDecodeError:
                        ai_text = ai_raw
                        action = None
                    
                    resp_data = {'text': ai_text}
                    if action:
                        resp_data['action'] = action
                    
                    self.send_response(200)
                    self.send_header('Content-type', 'application/json')
                    self.end_headers()
                    self.wfile.write(json.dumps(resp_data).encode())
            except urllib.error.URLError as e:
                self.send_response(500)
                self.send_header('Content-type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({'error': str(e)}).encode('utf-8'))
        elif self.path == '/api/gmail':
            try:
                service = get_gmail_service()
                
                query = "subscription OR receipt OR invoice OR billing OR renewal"
                results = service.users().messages().list(userId='me', q=query, maxResults=20).execute()
                messages = results.get('messages', [])
                
                extracted_data = []
                for message in messages:
                    msg = service.users().messages().get(userId='me', id=message['id'], format='metadata', metadataHeaders=['From', 'Date']).execute()
                    
                    headers = msg.get('payload', {}).get('headers', [])
                    sender = next((h['value'] for h in headers if h['name'] == 'From'), 'Unknown')
                    date = next((h['value'] for h in headers if h['name'] == 'Date'), 'Unknown')
                    
                    snippet = msg.get('snippet', '')
                    amount_match = re.search(r'\$[\d,]+\.\d{2}', snippet)
                    amount = amount_match.group(0) if amount_match else None
                    
                    extracted_data.append({
                        'sender': sender,
                        'date': date,
                        'amount': amount,
                        'snippet': snippet
                    })
                    
                self.send_response(200)
                self.send_header('Content-type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps(extracted_data).encode('utf-8'))
            except Exception as e:
                self.send_response(500)
                self.send_header('Content-type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({'error': str(e)}).encode('utf-8'))
        else:
            self.send_response(404)
            self.end_headers()
            self.wfile.write(b'Endpoint not found')

if __name__ == '__main__':
    port = 8000
    server_address = ('', port)
    httpd = HTTPServer(server_address, APIServerHandler)
    print(f"Starting Substract proxy server on port {port}...")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        pass
    httpd.server_close()
