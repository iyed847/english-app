import urllib.request
import json
import ssl

# Ignore SSL certificate errors
ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

key = "AIzaSyBJBAZ0XP1GlOOqzmFs0YwqSIHVNrLViL8"
url = f"https://generativelanguage.googleapis.com/v1beta/models?key={key}"

try:
    print("Fetching models...")
    with open('models_out.txt', 'w') as f:
        with urllib.request.urlopen(url, context=ctx) as response:
            data = json.loads(response.read().decode())
            f.write(f"Found {len(data.get('models', []))} models.\n")
            for model in data.get('models', []):
                name = model.get('name')
                if 'flash' in name or 'gemini' in name:
                    f.write(f"Name: {name}\n")
                    f.write(f"Methods: {model.get('supportedGenerationMethods')}\n")
                    f.write("-" * 20 + "\n")
    print("Done writing to models_out.txt")
except Exception as e:
    print(f"Error: {e}")
