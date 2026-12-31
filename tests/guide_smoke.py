import os
from playwright.sync_api import sync_playwright
from pathlib import Path
root=Path(__file__).resolve().parent.parent
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get('POP_CHROMIUM'),args=['--no-sandbox'])
    context=browser.new_context(viewport={'width':1440,'height':900},accept_downloads=True,permissions=['clipboard-read','clipboard-write'])
    page=context.new_page(); errors=[]; requests=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.on('request',lambda req: requests.append(req.url))
    page.goto('http://127.0.0.1:8765/')
    page.wait_for_function("document.querySelector('#promptText').value.includes('9 original photos')")
    assert page.locator('header a.github').get_attribute('href')=='https://github.com/zeyuShawn/popnine'
    assert page.locator('.hero-visual img').evaluate('(img)=>img.complete && img.naturalWidth>0')
    assert page.locator('input[type=file]').count()==0
    page.locator('#count').select_option('12')
    page.locator('#theme').select_option('travel')
    page.locator('#title').fill('Kyoto')
    assert "12 original photos" in page.locator('#promptText').input_value()
    assert "Kyoto" in page.locator('#promptText').input_value()
    page.locator('#copy').click()
    assert page.evaluate('navigator.clipboard.readText()')==page.locator('#promptText').input_value()
    with page.expect_download() as d: page.locator('#download').click()
    assert Path(d.value.path()).read_text()==page.locator('#promptText').input_value()
    for language,expected in [('zh','12 张原始照片'),('ja','12枚の元写真')]:
        page.locator('#language').select_option(language)
        assert expected in page.locator('#promptText').input_value()
    page.locator('#language').select_option('zh')
    assert page.locator('.hero-tagline').is_visible()
    assert page.locator('.hero-tagline').inner_text()=='Make your memories pop.'
    assert '访问zeyuShawn的Github项目' in page.locator('.hero .outline').inner_text()
    assert page.locator('.hero .lead').inner_text()=='将 4–12 张照片组合成一个 2.5D 盲盒海报：立体烤漆相框、裸眼3D，以及一只盲盒小猫。'
    page.locator('#count').select_option('4')
    assert '4 张原始照片' in page.locator('#promptText').input_value()
    page.screenshot(path=str(root/'test-output/guide-desktop.png'),full_page=True)
    page.set_viewport_size({'width':390,'height':844})
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
    page.screenshot(path=str(root/'test-output/guide-mobile.png'),full_page=True)
    assert not errors,errors
    assert all(url.startswith('http://127.0.0.1:8765/') for url in requests),requests
    assert not any('/api/' in url for url in requests)
    print('Guide smoke: GitHub link, demo image, all languages, count, custom title, clipboard, download, mobile and no API calls passed.')
    browser.close()
