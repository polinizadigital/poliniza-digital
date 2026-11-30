async (page) => {
  const root = 'http://127.0.0.1:4321';
  const checks = [];
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const check = (pass, label) => { if (!pass) throw new Error(label); checks.push(label); };
  await page.setViewportSize({width:1440,height:1000});
  await page.goto(root);
  await page.waitForTimeout(900);
  const image = page.locator('.hero-botanical img');
  const first = await image.evaluate(el => getComputedStyle(el).transform);
  await page.waitForTimeout(700);
  check(await image.evaluate(el => getComputedStyle(el).transform) !== first, 'Hero photograph moves over time');
  await page.locator('.motion-control').click();
  check(await image.evaluate(el => getComputedStyle(el).animationPlayState) === 'paused', 'Pause stops the photograph');
  check(await page.locator('.pollen-atmosphere i').first().evaluate(el => getComputedStyle(el).animationPlayState) === 'paused', 'Pause also stops the pollen');
  await page.locator('.motion-control').click();
  check(await image.evaluate(el => getComputedStyle(el).animationPlayState) === 'running', 'Resume restarts the photograph');
  await page.locator('[data-pain=vendas]').click();
  await page.waitForTimeout(150);
  check(await image.evaluate(el => getComputedStyle(el).animationPlayState) === 'paused', 'Ambient motion stops offscreen');
  check(await page.locator('#pain-photo').getAttribute('src') === '/assets/nature/hero-bee.webp', 'Pain choice changes the photograph');
  for (const width of [390,1440]) {
    await page.setViewportSize({width,height:1000});
    for (const route of ['','solucoes/','metodo/','contato/','blog/']) {
      await page.goto(`${root}/${route}`);
      await page.waitForTimeout(850);
      await page.locator('main img').evaluateAll(async images => { images.forEach(image => image.loading = 'eager'); await Promise.all(images.map(image => image.decode().catch(() => {}))); });
      await page.screenshot({path:`output/expressive-review/${route.replace('/','') || 'home'}-${width}.png`,fullPage:true});
      check(!await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), `No overflow ${route || 'home'} ${width}`);
    }
  }
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto(root);
  check(await page.locator('.motion-control').isHidden(), 'Reduced motion does not offer animated autoplay');
  check(await image.evaluate(el => getComputedStyle(el).animationName) === 'none', 'Reduced motion disables the decorative loop');
  check(await page.locator('.pollen-atmosphere').evaluate(el => getComputedStyle(el).display) === 'none', 'Reduced motion removes the pollen');
  check(!errors.length, 'No JavaScript exceptions');
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto(root);
  return {passed:checks.length,checks,errors};
}
