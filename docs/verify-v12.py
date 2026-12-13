# -*- coding: utf-8 -*-
"""v12 A안 로컬 검증 — 로컬 HTTP + Chromium(SwiftShader) 헤드리스.
PC 1440x900 / 모바일 375x812 두 뷰포트에서 콘솔 에러·레이아웃·기능·저장 유지·손상 세이브 복구를 확인한다.
KINDS=desktop|mobile|corrupt, PART=<파일 접미사> 로 세션을 나눠 실행한다(소프트웨어 GL 컨텍스트 누적 방지)."""
import os, json, time, threading, functools, http.server, socketserver, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent  # 저장소 루트(docs/ 밖)를 서빙
LIBROOT = '/workspace/work/.browsers/root'
os.environ['LD_LIBRARY_PATH'] = ':'.join([
    LIBROOT + '/usr/lib/x86_64-linux-gnu', LIBROOT + '/lib/x86_64-linux-gnu', LIBROOT + '/usr/lib',
    os.environ.get('LD_LIBRARY_PATH', '')])
os.environ['FONTCONFIG_PATH'] = LIBROOT + '/etc/fonts'
os.environ['XDG_DATA_DIRS'] = LIBROOT + '/usr/share'

from playwright.sync_api import sync_playwright

PORT = 8137
URL = 'http://127.0.0.1:%d/index.html?qa=1' % PORT
SHOTS = ROOT / 'docs' / 'screenshots'
SHOTS.mkdir(parents=True, exist_ok=True)
RESULT = {'desktop': {}, 'mobile': {}, 'corrupt': {}}
SEED = json.dumps({'sv': 7, 'tutDone': True, 'prog': 30, 'best': 1200,
                   'bank': 600, 'perm': {'dmg': 1, 'rate': 0, 'coin': 0}}, ensure_ascii=False)


class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def serve():
    handler = functools.partial(Q, directory=str(ROOT))
    socketserver.TCPServer.allow_reuse_address = True
    httpd = socketserver.TCPServer(('127.0.0.1', PORT), handler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd


def attach_log(pg, bucket):
    t0 = time.time()

    def on_console(msg):
        if msg.type == 'error':
            t = msg.text
            if any(d in t for d in ('googlesyndication', 'adsbygoogle', 'ERR_', 'net::', 'doubleclick')):
                return
            bucket.append('console@%.1fs: %s' % (time.time() - t0, t[:1500]))
    pg.on('console', on_console)
    pg.on('pageerror', lambda e: bucket.append('pageerror@%.1fs: %s' % (time.time() - t0, str(e)[:500])))


def shot(pg, name, out=None, clip=None):
    try:
        kw = {'path': str(SHOTS / name)}
        if clip:
            kw['clip'] = clip
        pg.screenshot(**kw)
        return True
    except Exception as e:
        if out is not None:
            out.setdefault('shot_fail', []).append('%s: %s' % (name, str(e)[:80]))
        return False


def state(pg):
    return pg.evaluate("window.__rlTest?window.__rlTest.state():null")


def clear_dialogs(pg):
    for _ in range(2):
        if pg.evaluate("(()=>{const d=document.querySelector('#charmD');return !!d&&d.open})()"):
            pg.click('#choices button')
            pg.wait_for_timeout(350)
        if pg.evaluate("(()=>{const d=document.querySelector('#shopD');return !!d&&d.open})()"):
            pg.click('#shopX')
            pg.wait_for_timeout(200)


def stage_clip(pg):
    return pg.evaluate("(()=>{const b=document.querySelector('#stage').getBoundingClientRect();return {x:Math.max(0,b.x),y:Math.max(0,b.y),width:b.width,height:Math.min(b.height,innerHeight-Math.max(0,b.y))}})()")


def run_flow(pg, out, suffix, ERRB=None):
    mark_t = [time.time()]
    out['marks'] = []

    def mark(n):
        out['marks'].append((round(time.time() - mark_t[0], 1), n))

    def boot():
        pg.wait_for_timeout(3000)
        for _ in range(40):
            if pg.evaluate("!!document.querySelector('#playC .hTitle')"):
                break
            pg.wait_for_timeout(500)
        pg.wait_for_timeout(900)

    pg.goto(URL, wait_until='load')
    boot()
    out['booted'] = pg.evaluate("!!document.querySelector('#playC .hTitle')")
    out['title'] = pg.title()
    out['lobby_ok'] = pg.evaluate("document.body.classList.contains('scr-lobby') && !!document.querySelector('#playC .hTitle')")
    out['overflow_lobby'] = pg.evaluate("document.documentElement.scrollWidth - innerWidth")
    st = state(pg)
    out['loaded_perm'] = st and st.get('perm')
    out['loaded_bank'] = st and st.get('bank')
    shot(pg, 'v12-%s-lobby.png' % suffix, out)
    mark('lobby')

    # ---- ② 로비 영구 강화 ----
    pg.click('#ltabs [data-tab="shop"]')
    pg.wait_for_timeout(400)
    out['perm_rows'] = pg.evaluate("document.querySelectorAll('#permC .pmRow').length")
    out['perm_bank_ui'] = pg.inner_text('#pBank')
    out['overflow_shop'] = pg.evaluate("document.documentElement.scrollWidth - innerWidth")
    pg.evaluate("(()=>{const e=document.querySelector('.permC');if(e)e.scrollIntoView({block:'center'})})()")
    pg.wait_for_timeout(350)
    shot(pg, 'v12-%s-perm.png' % suffix, out)
    pg.evaluate("scrollTo(0,0)")
    pg.wait_for_timeout(200)
    before = state(pg)
    pg.click('#permC [data-perm="dmg"]')
    pg.wait_for_timeout(500)
    after = state(pg)
    out['perm_buy'] = {'perm_before': before['perm'], 'perm_after': after['perm'],
                       'bank_before': before['bank'], 'bank_after': after['bank']}
    mark('perm buy')

    # ---- ① 무기 벤치 (세션 초반: 적이 있는 상태에서 무기 4종 발동) ----
    pg.click('#ltabs [data-tab="play"]')
    pg.wait_for_timeout(300)
    pg.click('#goB')
    pg.wait_for_function("document.body.classList.contains('scr-game')", timeout=8000)
    pg.wait_for_timeout(900)
    out['game_start'] = state(pg)
    out['overflow_game'] = pg.evaluate("document.documentElement.scrollWidth - innerWidth")
    pg.evaluate("window.__rlTest.start('normal',0)")
    pg.wait_for_timeout(700)
    clear_dialogs(pg)
    pg.evaluate("window.__rlTest.wave()")
    pg.wait_for_timeout(2300)
    clip = stage_clip(pg)
    shot(pg, 'v12-%s-weapons-0.png' % suffix, out, clip)
    for k, n in (('flame', 3), ('chain', 3), ('laser', 3), ('crit', 5)):
        pg.evaluate("window.__rlTest.grant('%s',%d)" % (k, n))
    frames = []
    for i in range(3):
        pg.wait_for_timeout(600)
        s1 = state(pg)
        frames.append({'enemies': s1['enemies'], 'coins': s1['coins']})
        shot(pg, 'v12-%s-weapons-%d.png' % (suffix, i + 1), out, clip)
    out['bench_frames'] = frames
    out['bench_vis'] = pg.evaluate("window.__rlTest.vis()")
    out['bench_chips'] = pg.evaluate("[...document.querySelectorAll('#chips .chip.rlc')].map(e=>e.textContent.trim())")
    pg.evaluate("window.__rlTest.clear()")
    pg.wait_for_timeout(700)
    if pg.evaluate("(()=>{const r=document.querySelector('#rl');return !!r && !r.hidden})()"):
        pg.click('#rlSkip')
    pg.wait_for_timeout(300)
    mark('weapon bench')

    # ---- 스테이지 5웨이브: 웨이브 클리어마다 3택 카드 → 클리어 화면·영구 코인 정산 ----
    pg.click('#lobbyB')
    pg.wait_for_timeout(900)
    pg.click('#ltabs [data-tab="play"]')
    pg.wait_for_timeout(300)
    pg.click('#goB')
    pg.wait_for_function("document.body.classList.contains('scr-game')", timeout=8000)
    pg.wait_for_timeout(900)

    picks = ['flame', 'chain', 'laser', 'crit', 'power']
    waves, modal_shot = [], False
    for i in range(5):
        clear_dialogs(pg)
        pg.click('#waveB')
        pg.wait_for_timeout(1100)
        n = pg.evaluate("window.__rlTest.clear()")
        try:
            pg.wait_for_function("(!document.querySelector('#over').hidden) || ((document.querySelector('#rl')) && !document.querySelector('#rl').hidden)", timeout=8000)
        except Exception:
            pass
        pg.wait_for_timeout(250)
        over = pg.evaluate("!document.querySelector('#over').hidden")
        modal = pg.evaluate("(()=>{const r=document.querySelector('#rl');return !!r && !r.hidden})()")
        waves.append({'wave': i + 1, 'cleared': n, 'modal': modal, 'over': over})
        mark('wave %d (modal=%s over=%s)' % (i + 1, modal, over))
        if modal:
            if not modal_shot:
                out['rl_cards'] = pg.evaluate("document.querySelectorAll('#rlCards .rlc').length")
                out['rl_card_text'] = pg.evaluate("[...document.querySelectorAll('#rlCards .rlc')].map(b=>b.querySelector('b').textContent+' / '+b.querySelector('p').textContent+' / '+b.querySelector('em').textContent)")
                out['rl_inside_stage'] = pg.evaluate("(()=>{const a=document.querySelector('#stage').getBoundingClientRect(),b=document.querySelector('#rl').getBoundingClientRect();return b.x>=a.x-1&&b.y>=a.y-1&&b.right<=a.right+1&&b.bottom<=a.bottom+1})()")
                out['rl_covers_ad'] = pg.evaluate("(()=>{const a=document.querySelector('.adwrap').getBoundingClientRect(),b=document.querySelector('#rl').getBoundingClientRect();return !(b.bottom<a.top||b.top>a.bottom||b.right<a.left||b.left>a.right)})()")
                out['rl_covers_header'] = pg.evaluate("(()=>{const a=document.querySelector('header.hud').getBoundingClientRect(),b=document.querySelector('#rl').getBoundingClientRect();return !(b.bottom<a.top||b.top>a.bottom||b.right<a.left||b.left>a.right)})()")
                out['rl_stage_position'] = pg.evaluate("getComputedStyle(document.querySelector('#stage')).position")
                shot(pg, 'v12-%s-wave-cards.png' % suffix, out)
                modal_shot = True
            offered = pg.evaluate("[...document.querySelectorAll('#rlCards .rlc')].map(b=>b.dataset.rc)")
            k = next((x for x in picks[i % len(picks):] + picks if x in offered), offered[0])
            pg.click('#rlCards [data-rc="%s"]' % k)
            pg.wait_for_timeout(400)
            if pg.evaluate("(()=>{const r=document.querySelector('#rl');return !!r && !r.hidden})()"):
                pg.click('#rlCards .rlc')
                pg.wait_for_timeout(300)
            clear_dialogs(pg)
        if over:
            break
    out['waves'] = waves
    out['after_waves'] = state(pg)
    out['over_visible'] = pg.evaluate("!document.querySelector('#over').hidden")
    out['over_bank_line'] = pg.evaluate("(()=>{const e=document.querySelector('#over .depl .perm');return e?e.textContent.trim():null})()")
    out['rl_build_chips'] = pg.evaluate("[...document.querySelectorAll('#chips .chip.rlc')].map(e=>e.textContent.trim())")
    shot(pg, 'v12-%s-result.png' % suffix, out)
    mark('result')

    # ---- 새로고침 후 저장 유지 (+ 손상 세이브는 별도 세션) ----
    saved = pg.evaluate("localStorage.getItem('jpd3-meta')")
    pg.reload(wait_until='load')
    boot()
    st2 = state(pg)
    out['reload_bank'] = st2 and st2.get('bank')
    out['reload_perm'] = st2 and st2.get('perm')
    out['save_version'] = json.loads(saved).get('sv') if saved else None
    out['save_bank'] = json.loads(saved).get('bank') if saved else None
    out['reload_matches_save'] = bool(saved and st2 and st2.get('bank') == json.loads(saved).get('bank'))
    out['ctx_lost'] = pg.evaluate("(()=>{const c=document.querySelector('#map');const gl=c.getContext('webgl2')||c.getContext('webgl');return gl?gl.isContextLost():'noctx'})()")
    shot(pg, 'v12-%s-lobby-after.png' % suffix, out)
    mark('reload')


def corrupt_test(br, out):
    ctx = br.new_context(viewport={'width': 1280, 'height': 800})
    ctx.add_init_script("localStorage.setItem('jpd3-meta','{broken json');")
    errs = []
    pg = ctx.new_page()
    attach_log(pg, errs)
    pg.goto(URL, wait_until='load')
    pg.wait_for_timeout(3500)
    st = state(pg)
    out['state'] = st
    out['recovered'] = bool(st and st.get('perm') == {'dmg': 0, 'rate': 0, 'coin': 0} and st.get('bank') == 0)
    out['booted'] = pg.evaluate("!!document.querySelector('#playC .hTitle')")
    out['errors'] = errs
    shot(pg, 'v12-corrupt-recover.png', out)
    ctx.close()


def main():
    httpd = serve()
    ARGS = ['--no-sandbox', '--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--mute-audio']
    seed_js = "if(!sessionStorage.getItem('__qaseed')){localStorage.setItem('jpd3-meta',%s);sessionStorage.setItem('__qaseed','1')}" % json.dumps(SEED)

    def one(kind):
        with sync_playwright() as p:
            br = p.chromium.launch(args=ARGS)
            if kind == 'corrupt':
                corrupt_test(br, RESULT['corrupt'])
            else:
                errs = []
                if kind == 'desktop':
                    ctx = br.new_context(viewport={'width': 1440, 'height': 900}, device_scale_factor=1)
                else:
                    ctx = br.new_context(viewport={'width': 375, 'height': 812}, device_scale_factor=2,
                                         is_mobile=True, has_touch=True,
                                         user_agent='Mozilla/5.0 (Linux; Android 14; SM-F946N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36')
                ctx.route('**fonts.googleapis.com**', lambda r: r.abort())
                ctx.route('**fonts.gstatic.com**', lambda r: r.abort())
                ctx.add_init_script(seed_js)
                pg = ctx.new_page()
                attach_log(pg, errs)
                run_flow(pg, RESULT[kind], kind, errs)
                RESULT[kind]['errors'] = errs
                ctx.close()
            br.close()

    for kind in os.environ.get('KINDS', 'desktop,mobile,corrupt').split(','):
        one(kind)
    httpd.shutdown()
    tag = os.environ.get('PART', 'all')
    (ROOT / 'docs' / ('verify-v12-%s.json' % tag)).write_text(json.dumps(RESULT, ensure_ascii=False, indent=1), encoding='utf-8')
    print(json.dumps(RESULT, ensure_ascii=False, indent=1))


main()
