import glob, os, re

base_dir = 'c:/Users/DELL/Desktop/college/article/Articles'
files = glob.glob(f'{base_dir}/*.html')

mapping = {
    'bca-vs-btech.html': 'BCA vs B.Tech.jpg',
    'best-career-options-after-12-th.html': 'Best Career Options After 12th.jpg',
    'best-engineering-colleges.html': 'Best Engineering Colleges.jpg',
    'best-jee-main-colleges.html': 'Best Colleges Accepting JEE.jpg',
    'best-medical-colleges.html': 'Best Medical Colleges Through NEET.jpg',
    'education-loan-guide.html': 'Education Loan Guide.jpg',
    'government-scholarships-after-12th.html': 'government scholarships after 12th.jpg',
    'low-fees-best-roi.html': 'Colleges with Lowest Fees & Best ROI.jpg',
    'scholarships-for-gujarat-students.html': 'Scholarships for Gujarat Students 2026.jpg',
    'top-mba-placements.html': 'Top MBA Colleges.jpg',
    'top-private-universities.html': 'Top Private Universities in India.jpg',
    'which-course-has-highest-salary.html': 'Which Course Has Highest Salary.jpg',
    'best-gujarat-engineering.html': 'WhatsApp Image 2026-05-23 at 11.02.52 AM.jpeg',
    'best-universities-in-surat-for-it-jobs-placements.html': 'WhatsApp Image 2026-05-23 at 11.11.00 AM.jpeg',
    'colleges-without-exam.html': 'WhatsApp Image 2026-05-23 at 11.11.59 AM.jpeg',
    'cuet-ug-2026-marks-vs-percentile.html': 'WhatsApp Image 2026-05-23 at 11.13.31 AM.jpeg',
    'government-vs-private.html': 'WhatsApp Image 2026-05-23 at 11.14.40 AM.jpeg',
    'top-10-universities-in-gujarat.html': '../../University.jpg',
    'top-cs-ai-colleges.html': '../../mern.jpg',
    'top-private-universities-gujarat.html': '../../moderncampus.jpg',
    'top-universities-in-ahmedabad-placement-details-2026.html': '../../smartclass.jpg'
}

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
    
    img = mapping.get(name, 'Best Career Options After 12th.jpg')
    articles.append({'name': name, 'title': title, 'img': img})

cards_html = ''
for a in articles:
    cards_html += f'''
        <article class="card">
          <div class="card-image">
            <img loading="lazy" src="{a['img']}" alt="{a['title']}">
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

track_start = content.find('<div class="carousel-track css-marquee">') + len('<div class="carousel-track css-marquee">')
if track_start == len('<div class="carousel-track css-marquee">') - 1:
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

with open(f'{base_dir}/articles.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Update complete")
