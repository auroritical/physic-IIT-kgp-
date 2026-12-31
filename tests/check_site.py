"""Build first (npm run build), then: python3 tests/check_site.py. Needs Playwright for Python."""
import functools, http.server, os, threading
from playwright.sync_api import sync_playwright
ROOT = os.path.join(os.path.dirname(__file__), "..")
OUT = os.path.join(os.path.dirname(__file__), "output"); os.makedirs(OUT, exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
class S(http.server.ThreadingHTTPServer):
    def handle_error(self, *a): pass  # the browser drops connections when it moves on
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=os.path.join(ROOT, "out")))
threading.Thread(target=srv.serve_forever, daemon=True).start()
B = f"http://127.0.0.1:{srv.server_port}"
with sync_playwright() as p:
    b = p.chromium.launch(); c = b.new_context(viewport={"width": 1366, "height": 900})
    c.route("**/*", lambda r: r.continue_() if "127.0.0.1" in r.request.url else r.abort())
    g = c.new_page(); js = []; g.on("pageerror", lambda e: js.append((g.url, str(e))))
    seen, todo, bad, over = set(), ["/"], [], []
    while todo:
        u = todo.pop()
        if u in seen: continue
        seen.add(u); r = g.goto(B + u, wait_until="domcontentloaded")
        if r.status != 200: bad.append((u, r.status)); continue
        if g.locator("h1").count() != 1: bad.append((u, "h1"))
        for h in g.eval_on_selector_all("a[href^='/']", "e=>e.map(x=>x.getAttribute('href'))"):
            path, _, frag = h.partition("#")
            if path not in seen: todo.append(path)
        if g.locator(".side a[aria-current]").count() and g.eval_on_selector(".side a[aria-current]", "e=>getComputedStyle(e).color===getComputedStyle(e).backgroundColor"): bad.append((u, "menu text hidden"))
        for w in (1366, 1000, 768, 375):
            g.set_viewport_size({"width": w, "height": 900})
            if g.evaluate("document.documentElement.scrollWidth>innerWidth"): over.append((u, w))
        g.set_viewport_size({"width": 1366, "height": 900})
    print(len(seen), "pages. Broken:", bad, "Too wide:", over)
    assert not bad and not over
    go = lambda u: g.goto(B + u, wait_until="load")
    n = lambda s: g.locator(s).count()
    go("/")
    items = g.locator(".main-nav>ul>li")
    for i in range(items.count()):
        g.mouse.move(5, 700); items.nth(i).hover(); assert n(".dropdown:visible") == 1
        x = g.locator(".dropdown:visible").bounding_box(); assert x["x"] >= 0 and x["x"] + x["width"] <= 1366
    g.mouse.move(5, 700); assert n(".dropdown:visible") == 0
    assert n("header [type=search]") == 0 and n("a[href*='support']") == 0 and "PhySoc, the" not in g.locator("main").inner_text()
    g.get_by_role("button", name="Next slide").click(); assert "Research" in g.locator(".hero h2").inner_text()
    g.get_by_role("button", name="Next news").click(); assert "2 of 3" in g.locator(".stepper").inner_text()
    g.get_by_role("link", name="About", exact=True).first.click(); g.wait_for_url("**/about/")   # section names open main pages
    link = g.locator(".side ul a").first; link.hover(); assert link.evaluate("e=>getComputedStyle(e).color") == "rgb(255, 255, 255)"
    go("/people/faculty/"); total = n(".cards li"); assert n(".cards img") == 46 and total == 48; go("/people/staff/"); assert n(".cards img") == 13; go("/people/faculty/")
    go("/academics/undergraduate/advisors/"); assert n(".cards li") == 6 and n(".cards img") == 6 and "XYZ" not in g.locator("main").inner_text(); go("/people/faculty/")
    count = 0
    for t in ("Professor", "Associate Professor", "Assistant Professor", "Other Appointments"):
        g.get_by_role("button", name=t, exact=True).click(); count += n(".cards li")
    assert count == total
    go("/people/scholars/"); assert n("tbody tr") == 20
    g.get_by_role("button", name="Page 3").click(); assert n("tbody tr") == 5
    go("/academics/undergraduate/students/"); assert n("tbody tr") == 20 and "@" not in g.locator("table").inner_text() and "Roll number" in g.locator("thead").inner_text()
    g.get_by_label("Batch").select_option("Second year"); assert n("tbody tr") == 8
    go("/research/papers/"); g.get_by_label("Year").select_option("2024"); assert n(".papers li") == 3
    go("/news-events/news/"); assert n(".news-cards li") == 6; g.get_by_role("button", name="Page 3").click(); assert n(".news-cards li") == 4
    go("/news-events/events/"); assert n("iframe") == 1
    go("/academics/undergraduate/"); assert n("#awards details") >= 3
    assert g.goto(B + "/academics/awards/").status == 404
    faint, unloaded = [], []
    for u in sorted(seen):
        go(u)
        if g.evaluate("[...document.images].some(i=>!i.naturalWidth)"): unloaded.append(u)
        if g.evaluate("[...document.querySelectorAll('hr,main li,main td,main th,main section,main article,main details,header,footer *')].some(e=>{const s=getComputedStyle(e);return ['Top','Bottom'].some(k=>parseFloat(s['border'+k+'Width'])>0&&s['border'+k+'Style']!='none')&&!e.closest('.lockup')&&!e.matches('button,a')})"): faint.append(u)
    assert not faint, faint
    assert not unloaded, unloaded
    for name, u in {"home": "/", "about": "/about/", "academics": "/academics/", "ug": "/academics/undergraduate/", "pg": "/academics/graduate/", "people": "/people/", "faculty": "/people/faculty/", "research": "/research/", "life": "/student-life/", "physoc": "/student-life/physoc/", "voices": "/student-life/voices/", "team": "/student-life/physoc/team/", "pevents": "/student-life/physoc/events/", "ansatz": "/about/ansatz/", "advisors": "/academics/undergraduate/advisors/", "history": "/about/history/", "staff": "/people/staff/", "activities": "/student-life/activities/", "newshome": "/news-events/", "news": "/news-events/news/", "article": "/news-events/news/sample-1/", "events": "/news-events/events/", "openings": "/about/openings/", "students": "/academics/undergraduate/students/", "profile": "/people/faculty/vishwanath-shukla/", "lab": "/research/labs/nuclear-physics/", "courses": "/academics/undergraduate/courses/"}.items():
        go(u); g.screenshot(path=f"{OUT}/{name}.png", full_page=True)
    g.set_viewport_size({"width": 375, "height": 800})
    for name, u in {"m-home": "/", "m-people": "/people/", "m-news": "/news-events/"}.items():
        go(u); g.screenshot(path=f"{OUT}/{name}.png", full_page=True)
    go("/"); y = lambda s: g.locator(s).bounding_box(); assert y(".menu-button")["y"] < y(".brand")["y"] + y(".brand")["height"]; g.click(".menu-button"); g.get_by_role("button", name="Academic Programmes pages").click(); g.screenshot(path=f"{OUT}/m-menu.png")
    g.locator(".dropdown:visible a").first.click(); g.wait_for_url("**/academics/undergraduate/"); assert not g.locator(".main-nav").is_visible()
    assert not js, js
    print("All checks passed"); b.close()
