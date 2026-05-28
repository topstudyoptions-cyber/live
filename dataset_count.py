from collections import Counter
import re
from pathlib import Path
text = Path('engneering.js').read_text(encoding='utf-8')
print('states', Counter(re.findall(r'state:\s*"([^"]+)"', text)))
print('cities', Counter(re.findall(r'city:\s*"([^"]+)"', text)))
print('specializations', Counter(re.findall(r'specialization:\s*"([^"]+)"', text)))
print('special total', sum(Counter(re.findall(r'specialization:\s*"([^"]+)"', text)).values()))
