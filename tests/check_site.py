from playwright.sync_api import sync_playwright
from urllib.parse import urljoin
B="http://localhost:3111"
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(viewport={"width":1366,"height":900})
    c.route("**/*",lambda r:r.continue_() if "localhost" in r.request.url else r.abort())
    g=c.new_page(); errs=[]; g.on("pageerror",lambda e:errs.append(str(e)))
    seen=set(); todo=["/"]
    bad=[];over=[]
    while todo:
        u=todo.pop()
        if u in seen: continue
        seen.add(u); r=g.goto(B+u,wait_until="domcontentloaded")
        if r.status!=200: bad.append((u,r.status))
        if g.locator("h1").count()!=1: bad.append((u,"h1"))
        for h in g.eval_on_selector_all("a[href^='/']","e=>e.map(x=>x.getAttribute('href'))"): 
            if h.split('#')[0] not in seen: todo.append(h.split('#')[0])
        for w in (1366,1000,768,375):
            g.set_viewport_size({"width":w,"height":900})
            if g.evaluate("document.documentElement.scrollWidth>innerWidth"): over.append((u,w))
        g.set_viewport_size({"width":1366,"height":900})
    print(len(seen),"routes; bad",bad,"overflow",over,"js",errs)
    print("404:",g.goto(B+"/nope/x").status)
    g.goto(B+"/",wait_until="load")
    for i in range(6):
        btn=g.locator(".nav-list>li>button").nth(i); btn.click()
        assert g.locator(".dropdown:visible").count()==1
        bx=g.locator(".dropdown:visible").bounding_box(); assert bx["x"]+bx["width"]<=1366,bx
    g.keyboard.press("Escape"); assert g.locator(".dropdown:visible").count()==0
    g.locator(".nav-list>li>button").nth(1).click(); g.screenshot(path="tests/output/home.png")
    g.keyboard.press("Escape"); g.screenshot(path="tests/output/full.png",full_page=True)
    g.fill("#search-desktop","integration bee"); g.keyboard.press("Enter"); g.wait_for_url("**/search**"); print(g.locator(".content").inner_text()[:200])
    g.goto(B+"/academics/undergraduate"); g.screenshot(path="tests/output/inner.png",full_page=True)
    g.set_viewport_size({"width":375,"height":800}); g.goto(B+"/",wait_until="load"); g.screenshot(path="tests/output/m1.png")
    g.click(".menu-button"); g.locator(".nav-list>li>button").nth(0).click(); g.screenshot(path="tests/output/m2.png")
    g.locator(".dropdown:visible a").nth(1).click(); g.wait_for_url("**/about/department"); assert not g.locator(".main-nav").is_visible()
    b.close()
