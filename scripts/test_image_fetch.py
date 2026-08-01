import urllib.request
import re

url = 'https://www.addressbox.com/project-detail-page/bunglow-villa-for-sale-in-gajanan-villa-naroda-ahmedabad?pid=BhRYQ1lFUlw'
headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
}

req = urllib.request.Request(url, headers=headers)
with urllib.request.urlopen(req, timeout=10) as resp:
    html = resp.read().decode('utf-8', errors='ignore')

# Search for any image filename or image URL string in next_f payload
matches = re.findall(r'[\"\']([^\"]+\.(?:jpg|jpeg|png|webp|svg|gif))[\"\']', html, re.IGNORECASE)
print(f"Total matching image paths found: {len(matches)}")
print("Unique image strings:", set(matches))
