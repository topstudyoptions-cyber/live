import re, glob, os

with open('c:/Users/DELL/Desktop/college/article/Articles/articles.html', 'r', encoding='utf-8') as f:
    html = f.read()

def extract_hrefs(text):
    return re.findall(r'<a class="read-more-btn" href="(.*?)"', text)

track_start = html.find('<div class="carousel-track">')
grid_start = html.find('id="articlesGrid"')

track_html = html[track_start:grid_start]
grid_html = html[grid_start:]

track_hrefs = extract_hrefs(track_html)
grid_hrefs = extract_hrefs(grid_html)

all_files = glob.glob('c:/Users/DELL/Desktop/college/article/Articles/*.html')
all_names = [os.path.basename(f) for f in all_files if os.path.basename(f) not in ['articles.html', 'article-details.html']]

missing_in_track = set(all_names) - set(track_hrefs)
missing_in_grid = set(all_names) - set(grid_hrefs)

print('Missing in track:', missing_in_track)
print('Missing in grid:', missing_in_grid)
