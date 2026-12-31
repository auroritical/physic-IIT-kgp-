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
    for i in range(6):
        g.locator(".nav-list>li>button").nth(i).click(); assert n(".dropdown:visible") == 1
        x = g.locator(".dropdown:visible").bounding_box(); assert x["x"] + x["width"] <= 1366
    g.keyboard.press("Escape"); assert n(".dropdown:visible") == 0
    g.screenshot(path=f"{OUT}/home.png"); g.screenshot(path=f"{OUT}/home-full.png", full_page=True)
    g.fill("#search-desktop", "quantum mechanics"); g.keyboard.press("Enter"); g.wait_for_url("**/search/**")
    g.wait_for_selector(".link-list a"); assert g.locator(".link-list a", has_text="Courses").count() >= 1
    go("/people/faculty/"); total = n(".cards li"); g.get_by_label("Designation").select_option("Professor"); assert 0 < n(".cards li") < total
    g.get_by_label("Research area").select_option("Optics and Photonics"); assert n(".cards li") > 1
    g.get_by_label("Search faculty").fill("zzz"); assert n(".cards li") == 0; print("faculty", total)
    go("/people/faculty/"); assert n(".cards img") == 0; g.screenshot(path=f"{OUT}/faculty-full.png", clip={"x":0,"y":0,"width":1366,"height":1900}, full_page=True)
    go("/people/faculty/vishwanath-shukla/"); assert n(".content img") == 0; g.screenshot(path=f"{OUT}/profile-full.png", full_page=True)
    go("/research/areas/"); assert g.locator(".area .tba").count() == 0; g.screenshot(path=f"{OUT}/areas.png", full_page=True)
    go("/people/scholars/"); assert n("tbody tr") == 20
    g.get_by_role("button", name="Page 3").click(); assert n("tbody tr") == 5; assert g.get_by_role("button", name="Next", exact=True).is_disabled()
    g.get_by_label("Search scholars").fill("45"); assert n("tbody tr") == 1
    go("/research/papers/"); g.get_by_label("Year").select_option("2024"); assert n(".papers li") == 3
    g.get_by_label("Search by author").fill("XYZ 2"); assert n(".papers li") == 1
    go("/news-events/news/"); assert n(".news-list li") == 6; g.get_by_role("button", name="Page 3").click(); assert n(".news-list li") == 2
    g.get_by_label("Category").select_option("Awards"); assert n(".news-list li") == 2
    go("/academics/undergraduate/students/"); g.get_by_label("Batch").select_option("Second year"); assert n(".cards li") == 6
    go("/support/"); g.get_by_label("Other amount").check(); g.fill("#other", "1500"); g.fill("#name", "Test Donor"); g.fill("#email", "test@example.com")
    g.get_by_role("button", name="Continue").click(); assert "₹1,500" in g.locator(".donate-done").inner_text(); assert "mailto:hod@phy.iitkgp.ac.in" in g.get_by_role("link", name="Email the department").get_attribute("href")
    for name, u in {"faculty": "/people/faculty/", "courses": "/academics/undergraduate/courses/", "ug": "/academics/undergraduate/", "support": "/support/", "profile": "/people/faculty/saikat-das/", "labs": "/research/labs/", "advisors": "/academics/undergraduate/advisors/", "awards": "/academics/awards/", "voices": "/student-life/voices/", "news": "/news-events/news/"}.items():
        go(u); g.screenshot(path=f"{OUT}/{name}.png")
    g.set_viewport_size({"width": 375, "height": 800}); go("/"); g.screenshot(path=f"{OUT}/m1.png")
    g.click(".menu-button"); g.locator(".nav-list>li>button").nth(1).click(); g.screenshot(path=f"{OUT}/m2.png")
    g.locator(".dropdown:visible a").first.click(); g.wait_for_url("**/academics/undergraduate/"); assert not g.locator(".main-nav").is_visible()
    go("/"); assert len(g.eval_on_selector(".programme-grid", "e=>getComputedStyle(e).gridTemplateColumns").split()) == 1; g.screenshot(path=f"{OUT}/m-home.png", full_page=True)
    go("/people/scholars/"); g.screenshot(path=f"{OUT}/m3.png")
    assert not js, js
    print("All checks passed"); b.close()
