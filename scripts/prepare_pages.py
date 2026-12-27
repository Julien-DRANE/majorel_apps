"""Prépare les URL absolues pour GitHub Pages à partir de GITHUB_REPOSITORY."""
import os
from pathlib import Path
from urllib.parse import quote
repo=os.environ['GITHUB_REPOSITORY']
owner,name=repo.split('/',1)
base=f'https://{owner}.github.io/' + ('' if name.lower()==f'{owner.lower()}.github.io' else quote(name)+'/')
Path('sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+base+'</loc></url></urlset>\n',encoding='utf-8')
Path('robots.txt').write_text('User-agent: *\nAllow: /\nSitemap: '+base+'sitemap.xml\n',encoding='utf-8')

p=Path('index.html')
s=p.read_text(encoding='utf-8').replace('content="assets/og.png"', 'content="'+base+'assets/og.png"').replace('<meta property="og:type"', '<link rel="canonical" href="'+base+'"><meta property="og:url" content="'+base+'"><meta property="og:type"')
p.write_text(s,encoding='utf-8')
