from pathlib import Path

root = Path(__file__).resolve().parent
article_files = sorted(root.glob('article/**/*.html'))
changed = []

for path in article_files:
    text = path.read_text(encoding='utf-8', errors='ignore')
    lines = text.splitlines()
    output = []
    footer_seen = False
    footer_js_seen = False
    for line in lines:
        stripped = line.strip()
        if stripped == '<college-footer></college-footer>':
            if not footer_seen:
                output.append(line)
                footer_seen = True
            continue
        if stripped == '<script src="../../footer.js"></script>':
            if not footer_js_seen:
                output.append(line)
                footer_js_seen = True
            continue
        output.append(line)

    if not footer_seen or not footer_js_seen:
        insert_index = None
        for idx, line in enumerate(output):
            if line.strip() == '<script src="../../script.js"></script>':
                insert_index = idx
                break
        if insert_index is None:
            insert_index = len(output)
        footer_block = ["  <college-footer></college-footer>", "  <script src=\"../../footer.js\"></script>"]
        output[insert_index:insert_index] = footer_block

    new_text = '\n'.join(output)
    if new_text != text:
        path.write_text(new_text, encoding='utf-8')
        changed.append(str(path.relative_to(root)))

print('Updated files:')
for path in changed:
    print(path)
print(f'Total updated: {len(changed)}')
