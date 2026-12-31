import os
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent.parent
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get('POP_CHROMIUM'),args=['--no-sandbox'])
 page=browser.new_page(viewport={'width':1280,'height':900},accept_downloads=True)
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto('http://127.0.0.1:8765/studio.html')
 page.locator('#count').wait_for()
 page.wait_for_function("document.querySelector('#count').textContent === '9 / 12' && !document.querySelector('#download').disabled")
 page.wait_for_timeout(500)
 page.screenshot(path=str(root/'test-output/desktop.png'),full_page=True)
 with page.expect_download() as di:page.locator('#download').click()
 di.value.save_as(str(root/'test-output/poster.png'))
 page.locator('#files').set_input_files([str(root/f'assets/photo-{i}.jpg') for i in range(1,7)])
 page.wait_for_function("document.querySelector('#count').textContent === '6 / 12' && !document.querySelector('#download').disabled")
 page.locator('#title').fill('2027');page.locator('#theme').select_option('travel');page.locator('[data-palette=dream]').click()
 page.get_by_role('button',name='Edit photo 1',exact=True).click();page.locator('#resetMask').click()
 b=page.locator('#maskCanvas').bounding_box()
 for x,y in [(0.3,.2),(.6,.2),(.6,.6),(.3,.6)]: page.mouse.click(b['x']+b['width']*x,b['y']+b['height']*y)
 page.locator('#applyMask').click()
 with page.expect_download() as di:page.locator('#download').click()
 di.value.save_as(str(root/'test-output/poster6.png'))
 # Exercise the minimum and maximum layouts with browser uploads.
 for n in (4,12):
  page.locator('#files').set_input_files([str(root/f'assets/photo-{(i%9)+1}.jpg') for i in range(n)])
  page.wait_for_function(f"document.querySelector('#count').textContent === '{n} / 12' && !document.querySelector('#download').disabled")
  with page.expect_download() as d:page.locator('#download').click()
  d.value.save_as(str(root/f'test-output/poster{n}.png'))
 page.locator('#clear').click();assert page.locator('#download').is_disabled()
 page.locator('#sample').click();page.wait_for_function("document.querySelector('#count').textContent === '9 / 12'")
 page.locator('#lang').click();assert '上传' in page.locator('#drop').inner_text()
 page.set_viewport_size({'width':390,'height':844});page.screenshot(path=str(root/'test-output/mobile.png'),full_page=True)
 assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
 assert not errors,errors
 print('Browser smoke: sample, 4/6/12-photo upload, theme, manual mask, PNG exports, clear, language, mobile overflow passed')
 browser.close()
