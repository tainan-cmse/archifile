#!/usr/bin/env python3
"""每天抓檔案管理局官網「新聞專區」最新幾則，寫成 daily/news.json（每日一檔首頁用）。
只用 Python 內建套件。抓不到時不動舊檔，讓網站繼續顯示上一次的新聞。"""
import json, re, sys, html, os, datetime, urllib.request

SRC = 'https://www.archives.gov.tw/tw/arctw/236.html?q_topCat=03'
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'news.json')
KEEP = 6

def main():
    req = urllib.request.Request(SRC, headers={'User-Agent': 'archifile-daily-news/1.0'})
    try:
        s = urllib.request.urlopen(req, timeout=40).read().decode('utf-8', 'ignore')
    except Exception as e:
        print('fetch failed:', e); return 0
    s = s[s.find('<section class="lp">'):]
    items = []
    for m in re.finditer(r'<li><a href="(https://www\.archives\.gov\.tw/tw/arctw/236-\d+\.html)" title="([^"]+)".*?<time>\s*(\d{2,3})-(\d{1,2})-(\d{1,2})\s*</time>', s, re.S):
        u, t, y, mo, d = m.groups()
        t = re.sub(r'\s+', ' ', html.unescape(t).replace('\u3000', ' ')).strip()
        items.append({'d': '%04d-%02d-%02d' % (int(y) + 1911, int(mo), int(d)), 't': t, 'u': u})
    items.sort(key=lambda x: x['d'], reverse=True)
    items = items[:KEEP]
    if not items:
        print('no items parsed; keep old file'); return 0
    old = None
    try:
        old = json.load(open(OUT, encoding='utf-8'))
    except Exception:
        pass
    if old and old.get('items') == items:
        print('no change'); return 0
    now = datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=8)
    data = {'updated': now.strftime('%Y-%m-%d %H:%M'), 'src': SRC, 'items': items}
    with open(OUT, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=1)
        f.write('\n')
    print('wrote', len(items), 'items')
    return 0

if __name__ == '__main__':
    sys.exit(main())
