#!/usr/bin/env python3
"""Builds the Pool website: src/ -> dist/index.html (CSS and JS inlined) plus dist/assets/.

python3 site/build.py            # build
The dist folder is what gets published (copied to pool-labs/pool-website, which Vercel serves).
"""
import pathlib
import shutil

ROOT = pathlib.Path(__file__).resolve().parent
SRC, DIST = ROOT / 'src', ROOT / 'dist'

HEAD = '''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Pool: the social layer of money</title>
<meta name="description" content="Pool is the social layer of money: your group chips in to one shared pool, and everyone spends it with their own card. Launching very soon.">
<link rel="canonical" href="https://poolapp.co/">
<meta property="og:type" content="website">
<meta property="og:url" content="https://poolapp.co/">
<meta property="og:title" content="Pool: the social layer of money">
<meta property="og:description" content="Your life is social. Now your money is too. One shared pool for your group, and everyone spends it with their own card.">
<meta property="og:image" content="https://poolapp.co/assets/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Pool: the social layer of money. Your life is social. Now your money is too. Launching very soon.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="https://poolapp.co/assets/og.jpg">
<meta name="theme-color" content="#A9E4FF">
<link rel="icon" type="image/png" sizes="32x32" href="assets/icon-32.png">
<link rel="apple-touch-icon" href="assets/icon-180.png">
<link rel="preload" href="assets/bea03247c7.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/0806f7323b.woff2" as="font" type="font/woff2" crossorigin>
<style>
{css}
</style>
</head>
<body>
'''


def build():
    css = '\n'.join((SRC / f).read_text() for f in ('site.css', 'site-extra.css', 'moves.css', 'drippy.css', 'groups.css', 'rewards.css', 'faq.css', 'social.css'))
    js = '\n'.join((SRC / f).read_text() for f in ('lfx.js', 'site.js', 'moves.js', 'drippy.js', 'groups.js', 'faq.js', 'rewards.js', 'social.js', 'perf.js', 'debug.js'))
    html = HEAD.replace('{css}', css.strip()) + (SRC / 'page.html').read_text().strip() + '\n<script>\n' + js + '\n</script>\n</body>\n</html>\n'
    if DIST.exists():
        shutil.rmtree(DIST)
    (DIST / 'assets').mkdir(parents=True)
    (DIST / 'index.html').write_text(html)
    # Subpages (/early-access, /contact): their own pages with the site's top bar, footer, fonts and styles
    # (asset paths made absolute for the subfolder), each with its own title, description and canonical address.
    def subpage(slug, title, desc, body, css_files, js_files):
        page_css = '\n'.join((SRC / f).read_text() for f in ('site.css', 'site-extra.css', 'faq.css') + css_files).replace('url(assets/', 'url(/assets/')
        head = (HEAD.replace('<title>Pool: the social layer of money</title>', f'<title>{title}</title>')
                .replace('content="Pool is the social layer of money: your group chips in to one shared pool, and everyone spends it with their own card. Launching very soon."', f'content="{desc}"')
                .replace('<link rel="canonical" href="https://poolapp.co/">', f'<link rel="canonical" href="https://poolapp.co/{slug}">')
                .replace('<meta property="og:url" content="https://poolapp.co/">', f'<meta property="og:url" content="https://poolapp.co/{slug}">')
                .replace('<meta property="og:title" content="Pool: the social layer of money">', f'<meta property="og:title" content="{title}">')
                .replace('href="assets/', 'href="/assets/'))
        assert head.count(f'poolapp.co/{slug}"') == 2 and 'href="assets/' not in head and f'<title>{title}</title>' in head
        page_js = '\n'.join((SRC / f).read_text() for f in js_files)
        out = head.replace('{css}', page_css.strip()) + (SRC / body).read_text().strip() + '\n<script>\n' + page_js + '\n</script>\n</body>\n</html>\n'
        (DIST / slug).mkdir(exist_ok=True)
        (DIST / slug / 'index.html').write_text(out)

    subpage('early-access', 'Get early access to Pool',
            'Save your spot for Pool, the social layer of money. Launching very soon. Every friend who joins with your invite link moves you up the list.',
            'early-body.html', ('early.css',), ('subnav.js', 'early.js'))
    subpage('contact', 'Contact Pool',
            'Questions, ideas, partnerships or press: get in touch with the Pool team.',
            'contact-body.html', ('early.css', 'contact.css'), ('subnav.js', 'contact.js'))
    (DIST / 'privacy').mkdir(exist_ok=True)
    (DIST / 'privacy' / 'index.html').write_text((SRC / 'privacy.html').read_text())
    (DIST / 'api').mkdir(exist_ok=True)
    for f in ('join.js', 'contact.js'):
        shutil.copy(ROOT / 'api' / f, DIST / 'api' / f)
    for a in (ROOT / 'assets').iterdir():
        shutil.copy(a, DIST / 'assets' / a.name)
    (DIST / 'robots.txt').write_text('User-agent: *\nAllow: /\nDisallow: /m2\nDisallow: /before\nDisallow: /r3\n\nSitemap: https://poolapp.co/sitemap.xml\n')
    (DIST / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
                                      '<url><loc>https://poolapp.co/</loc></url><url><loc>https://poolapp.co/early-access</loc></url><url><loc>https://poolapp.co/privacy</loc></url><url><loc>https://poolapp.co/contact</loc></url>\n</urlset>\n')
    print('dist/index.html', len(html), 'bytes;', len(list((DIST / 'assets').iterdir())), 'assets')


if __name__ == '__main__':
    build()
