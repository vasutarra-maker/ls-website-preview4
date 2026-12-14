#!/usr/bin/env python3
"""Run once with the actual production HTTPS URL, e.g. python3 configure-seo.py https://YOUR-DOMAIN/path/ .
Updates canonicals, social image URLs, sitemap and robots. Standard library only."""
import json, pathlib, sys, re, html
from urllib.parse import urlparse, urljoin
from xml.sax.saxutils import escape
r=pathlib.Path(__file__).resolve().parent
if len(sys.argv)!=2: sys.exit("Usage: python3 configure-seo.py https://your-real-domain/")
base=sys.argv[1].rstrip("/")+"/"
u=urlparse(base)
if u.scheme!="https" or not u.netloc or u.query or u.fragment: sys.exit("Supply the real HTTPS site base URL.")
pages=json.loads((r/"SEO-PAGES.json").read_text())
urls=[]
for k,m in pages.items():
 p=r/m["file"]; text=p.read_text()
 url=base if k=="home" else urljoin(base,m["file"])
 text=re.sub(r'<link[^>]*rel="canonical"[^>]*>','',text)
 text=re.sub(r'<meta[^>]*property="og:url"[^>]*>','',text)
 text=text.replace("</head>",f'<link rel="canonical" href="{html.escape(url,quote=True)}"><meta property="og:url" content="{html.escape(url,quote=True)}"></head>')
 for key in ["og:image","twitter:image"]:
  pattern=r'<meta\b[^>]*?(?:property|name)="'+re.escape(key)+r'"[^>]*>'
  # BeautifulSoup serializes content before property/name; replace the content attribute within tag.
  text=re.sub(pattern,lambda match:re.sub(r'content="[^"]*"',f'content="{html.escape(urljoin(base,m["image"]),quote=True)}"',match.group(0)),text)
 p.write_text(text)
 if m["index"]: urls.append(url)
(r/"sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+"\n".join("<url><loc>"+escape(x)+"</loc></url>" for x in urls)+"\n</urlset>\n")
(r/"robots.txt").write_text("User-agent: *\nAllow: /\nSitemap: "+urljoin(base,"sitemap.xml")+"\n")
print("Configured",len(urls),"indexable URLs.")
