import re

with open('index.html', 'r', encoding='utf-8') as f:
    index_content = f.read()

nav_match = re.search(r'<nav class="navbar">.*?</nav>', index_content, re.DOTALL)
if nav_match:
    navbar_html = nav_match.group(0)
else:
    print("Navbar not found in index.html")
    exit(1)

with open('career.html', 'r', encoding='utf-8') as f:
    career_content = f.read()

# Replace <nav class="career-nav"> ... </nav>
career_content = re.sub(r'<nav class="career-nav">.*?</nav>', navbar_html, career_content, flags=re.DOTALL)

# Add script.js if not present
if '<script src="script.js"></script>' not in career_content:
    career_content = career_content.replace('</body>', '    <script src="script.js"></script>\n</body>')

with open('career.html', 'w', encoding='utf-8') as f:
    f.write(career_content)

print("Navbar updated in career.html")
