async (page) => {
  const OUT = require('path').join(__dirname, '..', 'frames');
  const log = [];
  const p = page;
  await p.goto('https://wise-guys-experiment.vercel.app', { waitUntil: 'networkidle' });
  await p.evaluate(() => { try { localStorage.removeItem('wiseGuysData'); localStorage.removeItem('wiseGuysHistory'); } catch (e) {} });
  await p.reload({ waitUntil: 'networkidle' });
  await p.waitForTimeout(400);
  await p.click('#intro');
  await p.waitForTimeout(1200);
  const toStage = () => p.evaluate(() => { const r = document.querySelector('#stage').getBoundingClientRect(); window.scrollTo(0, window.scrollY + r.top - 8); });

  await p.click('#night');
  await p.waitForTimeout(300);
  await p.click('#speed');
  await toStage();
  await p.waitForFunction(() => /last man holding/i.test(document.querySelector('#call')?.textContent || ''), null, { timeout: 120000 });
  await toStage();
  await p.waitForTimeout(300);
  await p.screenshot({ path: `${OUT}/08-last-man-holding.png` }); log.push('08');
  log.push('call: ' + (await p.textContent('#call')));

  // slip, framed with the stamp in view
  await p.evaluate(() => { const r = document.querySelector('#slip').getBoundingClientRect(); window.scrollTo(0, window.scrollY + r.top - 90); });
  await p.waitForTimeout(400);
  await p.screenshot({ path: `${OUT}/09a-slip.png` }); log.push('09a');
  await p.click('#pay');
  await toStage();
  await p.waitForTimeout(380);
  await p.screenshot({ path: `${OUT}/09b-takes-the-middle.png` }); log.push('09b');
  await p.waitForTimeout(1000);
  await p.evaluate(() => { const r = document.querySelector('.book').getBoundingClientRect(); window.scrollTo(0, window.scrollY + r.top); });
  await p.waitForTimeout(900);
  await p.screenshot({ path: `${OUT}/10-the-book.png` }); log.push('10');
  return log.join('\n');
}
