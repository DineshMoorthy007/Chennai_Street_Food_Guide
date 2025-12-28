#!/usr/bin/env python3
"""
Simple HTTP server to run the Chennai Street Food Guide website locally
"""

import http.server
import socketserver
import webbrowser
import os
from pathlib import Path

def run_server(port=8000):
    """Run a simple HTTP server for the website"""
    
    # Change to the directory containing the HTML files
    web_dir = Path(__file__).parent
    os.chdir(web_dir)
    
    # Create server
    handler = http.server.SimpleHTTPRequestHandler
    
    try:
        with socketserver.TCPServer(("", port), handler) as httpd:
            print(f"🌴 Chennai Street Food Guide Server")
            print(f"📍 Serving at: http://localhost:{port}")
            print(f"🍴 Open your browser and visit the URL above")
            print(f"⏹️  Press Ctrl+C to stop the server")
            print("-" * 50)
            
            # Try to open browser automatically
            try:
                webbrowser.open(f'http://localhost:{port}')
                print("🌐 Opening browser automatically...")
            except:
                print("💡 Please open your browser manually and visit the URL")
            
            # Start server
            httpd.serve_forever()
            
    except KeyboardInterrupt:
        print("\n🙏 Server stopped. Vanakkam!")
    except OSError as e:
        if "Address already in use" in str(e):
            print(f"❌ Port {port} is already in use. Trying port {port + 1}...")
            run_server(port + 1)
        else:
            print(f"❌ Error starting server: {e}")

if __name__ == "__main__":
    run_server()