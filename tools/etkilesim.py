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
    i = str(b.get('i', ''))
    if re.match(r'^[a-z0-9]{6,24}$', i):
        isl = d.setdefault('islenen', {})
        if i in isl:
            return False  # aynı gönderim iki kez geldiyse bir kez say
        isl[i] = m['time']
    if b.get('t') == 'b':
        d['begeni'][v] = d['begeni'].get(v, 0) + 1
        return True
    if b.get('t') == 'y':
        metin = str(b.get('m', '')).strip()[:500]
        ad = str(b.get('n', '')).strip()[:30] or 'Misafir'
        if not metin:
            return False
        y = {'id': m['id'], 'ad': ad, 'metin': metin, 'zaman': m['time']}
        c = b.get('c')
        if isinstance(c, dict) and str(c.get('m', '')).strip():
            y['cevap'] = {'ad': str(c.get('n', '')).strip()[:30] or 'Misafir', 'metin': str(c.get('m', '')).strip()[:80]}
        d['yorum'].setdefault(v, []).append(y)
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
    isl = d.get('islenen', {})
    for i in [i for i, z in isl.items() if z < time.time() - 2 * OMUR]:
        del isl[i]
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


SOHBET_TOPIC = 'kh-ab-sohbet-fa3dba7cb31758c9'
SOHBET_PATH = 'data/sohbet.json'
KISILER = ('KucukHanim', 'Ayi')
SOHBET_OMUR = 24 * 3600
SOHBET_SAYI = 10


def sohbet():
    """Sohbet mesajlarını kalıcı dosyaya işler: en fazla son 10 mesaj, 24 saatten eskiler silinir."""
    d = json.load(open(SOHBET_PATH, encoding='utf-8'))
    since = str(d['son_zaman']) if d['son_zaman'] else 'all'
    with urllib.request.urlopen(f'https://ntfy.sh/{SOHBET_TOPIC}/json?poll=1&since={since}', timeout=30) as r:
        msgs = [json.loads(x) for x in r.read().decode('utf-8').splitlines() if x.strip()]
    msgs = sorted((m for m in msgs if m.get('event') == 'message'), key=lambda m: (m['time'], m['id']))
    eski, mevcut = set(d.get('son_idler', [])), {x['id'] for x in d['mesajlar']}
    degisti = False
    for m in msgs:
        if m['time'] < d['son_zaman'] or (m['time'] == d['son_zaman'] and m['id'] in eski):
            continue
        try:
            b = json.loads(m.get('message', ''))
        except Exception:
            b = None
        if isinstance(b, dict) and b.get('k') in KISILER and b.get('d') == 'seen':
            try:
                z = float(b.get('z', 0))
            except (TypeError, ValueError):
                z = 0
            ok = d.setdefault('okundu', {})
            if z > ok.get(b['k'], 0):
                ok[b['k']] = z
        elif isinstance(b, dict) and b.get('k') in KISILER and str(b.get('m', '')).strip() and m['id'] not in mevcut:
            d['mesajlar'].append({'id': m['id'], 'k': b['k'], 'm': str(b['m']).strip()[:1000], 'c': str(b.get('c', ''))[:20], 'zaman': m['time']})
        if m['time'] > d['son_zaman']:
            d['son_zaman'], d['son_idler'] = m['time'], []
        d['son_idler'].append(m['id'])
        degisti = True
    sinir = time.time() - SOHBET_OMUR
    kalan = sorted((x for x in d['mesajlar'] if x['zaman'] >= sinir), key=lambda x: x['zaman'])[-SOHBET_SAYI:]
    if kalan != d['mesajlar']:
        d['mesajlar'], degisti = kalan, True
    if degisti:
        json.dump(d, open(SOHBET_PATH, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('sohbet:', len(msgs), 'mesaj okundu, değişti:', degisti)


if __name__ == '__main__':
    main()
    sohbet()
