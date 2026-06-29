import json
import urllib.request
import urllib.error
from http.server import HTTPServer, BaseHTTPRequestHandler

GROQ_API_KEY = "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"

class ChatHandler(BaseHTTPRequestHandler):
    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

    def do_POST(self):
        if self.path == '/api/chat':
            if not GROQ_API_KEY or GROQ_API_KEY == "YOUR_GROQ_API_KEY_HERE":
                self.send_error_json(500, "API Key Groq belum diatur di server.py. Silakan masukkan API Key Anda.")
                return

            content_length = int(self.headers.get('Content-Length', 0))
            post_data = self.rfile.read(content_length)
            
            try:
                data = json.loads(post_data.decode('utf-8'))
                messages = data.get("messages", [])
                
                url = "https://api.groq.com/openai/v1/chat/completions"
                headers = {
                    "Authorization": f"Bearer {GROQ_API_KEY}",
                    "Content-Type": "application/json",
                    "User-Agent": "Mozilla/5.0"
                }
                
                payload = {
                    "model": "llama-3.1-8b-instant", 
                    "messages": messages,
                    "max_tokens": 1000
                }
                
                req = urllib.request.Request(url, data=json.dumps(payload).encode('utf-8'), headers=headers, method='POST')
                
                with urllib.request.urlopen(req) as response:
                    res_body = response.read()
                    res_json = json.loads(res_body.decode('utf-8'))
                    ai_content = res_json["choices"][0]["message"]["content"]
                    
                    self.send_response(200)
                    self.send_header('Content-Type', 'application/json')
                    self.send_header('Access-Control-Allow-Origin', '*')
                    self.end_headers()
                    self.wfile.write(json.dumps({"content": ai_content}).encode('utf-8'))
                    
            except urllib.error.HTTPError as e:
                err_body = e.read().decode('utf-8')
                self.send_error_json(e.code, f"Groq API Error: {err_body}")
            except Exception as e:
                self.send_error_json(500, f"Server Error: {str(e)}")
        else:
            self.send_response(404)
            self.end_headers()

    def send_error_json(self, code, message):
        self.send_response(200) 
        self.send_header('Content-Type', 'application/json')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.end_headers()
        self.wfile.write(json.dumps({"error": f"(HTTP {code}) {message}"}).encode('utf-8'))

if __name__ == '__main__':
    port = 5000
    server_address = ('127.0.0.1', port)
    httpd = HTTPServer(server_address, ChatHandler)
    print("==================================================")
    print(f"Backend Server berjalan di http://localhost:{port}")
    print("Pastikan untuk mengganti YOUR_GROQ_API_KEY_HERE")
    print("di file server.py dengan API Key Groq Anda.")
    print("Tekan Ctrl+C untuk menghentikan server.")
    print("==================================================")
    
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServer dihentikan.")
        httpd.server_close()
