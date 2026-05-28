import glob, os, re

base_dir = 'c:/Users/DELL/Desktop/college/article/Articles'
files = glob.glob(f'{base_dir}/*.html')
articles = []
for f in files:
    name = os.path.basename(f)
    if name in ['articles.html', 'article-details.html']: continue
    
    with open(f, 'r', encoding='utf-8') as html_file:
        content = html_file.read()
    
    m = re.search(r'<h1>(.*?)</h1>', content)
    if m:
        title = m.group(1).replace('<br>', ' ').strip()
    else:
        m2 = re.search(r'<h2>(.*?)</h2>', content)
        title = m2.group(1).replace('<br>', ' ').strip() if m2 else name.replace('.html', '').replace('-', ' ').title()
    
    title = re.sub(r'<[^>]+>', '', title)
    
    articles.append({'name': name, 'title': title})

cards_html = ''
for a in articles:
    img = 'Best Career Options After 12th.jpg'
    title_lower = a['title'].lower()
    if 'engineering' in title_lower or 'btech' in title_lower: img = 'Best Engineering Colleges.jpg'
    elif 'mba' in title_lower or 'management' in title_lower: img = 'Top MBA Colleges.jpg'
    elif 'medical' in title_lower or 'neet' in title_lower: img = 'Best Medical Colleges Through NEET.jpg'
    elif 'private' in title_lower: img = 'Top Private Universities in India.jpg'
    elif 'jee' in title_lower: img = 'Best Colleges Accepting JEE.jpg'
    elif 'salary' in title_lower: img = 'Which Course Has Highest Salary.jpg'
    elif 'loan' in title_lower: img = 'Education Loan Guide.jpg'
    
    cards_html += f'''
        <article class="card">
          <div class="card-image">
            <img loading="lazy" src="{img}" alt="Article Image">
          </div>
          <div class="card-body">
            <h2>{a['title']}</h2>
            <div class="card-footer">
              <p class="card-date">May 2026</p>
              <a class="read-more-btn" href="{a['name']}">Read More <span>&rarr;</span></a>
            </div>
          </div>
        </article>'''

with open(f'{base_dir}/articles.html', 'r', encoding='utf-8') as f:
    content = f.read()

track_start = content.find('<div class="carousel-track">') + len('<div class="carousel-track">')
track_end = content.find('</div>', content.rfind('</article>', track_start, content.find('id="articlesGrid"')))

new_track = f'\n          <!-- First Set -->{cards_html}\n          <!-- Duplicate Set for Seamless Loop -->{cards_html}\n        '
content = content[:track_start] + new_track + content[track_end:]

grid_start = content.find('id="articlesGrid"')
grid_start = content.find('>', grid_start) + 1
grid_end = content.find('</section>', grid_start)
grid_end = content.rfind('</div>', grid_start, grid_end)

new_grid = f'\n{cards_html}\n      '
content = content[:grid_start] + new_grid + content[grid_end:]

content = re.sub(r'function animate\(\).*?requestAnimationFrame\(animate\);\n      \}', '', content, flags=re.DOTALL)
content = re.sub(r'animate\(\);', '', content)
content = content.replace('<div class="carousel-track">', '<div class="carousel-track css-marquee">')

with open(f'{base_dir}/articles.html', 'w', encoding='utf-8') as f:
    f.write(content)

css_path = f'{base_dir}/styles.css'
with open(css_path, 'r', encoding='utf-8') as f:
    css = f.read()
if '.css-marquee' not in css:
    with open(css_path, 'a', encoding='utf-8') as f:
        f.write('''
@keyframes marquee {
  0% { transform: translate3d(0, 0, 0); }
  100% { transform: translate3d(-50%, 0, 0); }
}
.css-marquee {
  animation: marquee 30s linear infinite;
  width: max-content;
}
.carousel-track:hover {
  animation-play-state: paused;
}
''')

print("Update complete")
