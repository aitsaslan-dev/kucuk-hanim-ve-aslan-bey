"""ntfy'deki beğeni ve yorum mesajlarını data/etkilesim.json dosyasına işler.
GitHub Actions her 10 dakikada bir çalıştırır. ntfy mesajları 12 saat tutar; bu dosya kalıcı kayıttır."""
import json, re, sys, time, urllib.request

TOPIC = 'kh-ab-veri-27b994745f0ea81e'
PATH = 'data/etkilesim.json'
KEY = re.compile(r'^[a-z0-9_-]{1,40}$')
OMUR = 24 * 3600  # yorumlar 24 saat sonra silinir


def uygula(d, m):
    try:
        b = json.loads(m.get('message', ''))
    except Exception:
        return False
    if not isinstance(b, dict) or not KEY.match(str(b.get('v', ''))):
        return False
    v = b['v']
    if b.get('t') == 'b':
        d['begeni'][v] = d['begeni'].get(v, 0) + 1
        return True
    if b.get('t') == 'y':
        metin = str(b.get('m', '')).strip()[:500]
        ad = str(b.get('n', '')).strip()[:30] or 'Misafir'
        if not metin:
            return False
        d['yorum'].setdefault(v, []).append({'id': m['id'], 'ad': ad, 'metin': metin, 'zaman': m['time']})
        return True
    return False


def main():
    d = json.load(open(PATH, encoding='utf-8'))
    since = str(d['son_zaman']) if d['son_zaman'] else 'all'
    url = f'https://ntfy.sh/{TOPIC}/json?poll=1&since={since}'
    with urllib.request.urlopen(url, timeout=30) as r:
        satirlar = r.read().decode('utf-8').splitlines()
    msgs = [json.loads(s) for s in satirlar if s.strip()]
    msgs = [m for m in msgs if m.get('event') == 'message']
    msgs.sort(key=lambda m: (m['time'], m['id']))
    eski = set(d.get('son_idler', []))
    degisti = False
    for m in msgs:
        if m['time'] < d['son_zaman'] or (m['time'] == d['son_zaman'] and m['id'] in eski):
            continue
        uygula(d, m)
        if m['time'] > d['son_zaman']:
            d['son_zaman'], d['son_idler'] = m['time'], []
        d['son_idler'].append(m['id'])
        degisti = True
    sinir = time.time() - OMUR
    for v in list(d['yorum']):
        kalan = [y for y in d['yorum'][v] if y['zaman'] >= sinir]
        if len(kalan) != len(d['yorum'][v]):
            degisti = True
        if kalan:
            d['yorum'][v] = kalan
        else:
            del d['yorum'][v]
    if degisti:
        json.dump(d, open(PATH, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('yeni mesaj:', sum(1 for _ in msgs), 'değişti:', degisti)
    return 0


if __name__ == '__main__':
    sys.exit(main())
