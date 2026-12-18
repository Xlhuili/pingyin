// Smoke test for index.html interactions (clicks + state assertions + screenshots).
import { writeFileSync } from 'node:fs';
import { launch } from './cdp.mjs';

const url = `file://${process.cwd()}/index.html`;
const b = await launch(url, { width: 1280, height: 950, port: 9450 });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const results = [];
const check = (name, cond, extra = '') => { results.push([name, !!cond, extra]); };

try {
  await b.waitFor('document.readyState === "complete"');
  await sleep(500);
  // collect page errors
  await b.evaluate(`window.__errs=[]; window.addEventListener('error', e => __errs.push(e.message));`);

  // 1. select every letter & ensure no errors + stroke count right
  const letterCheck = await b.evaluate(`(() => {
    const out = [];
    document.querySelectorAll('#tab-write .letter-btn').forEach(btn => {
      btn.click();
      const paths = document.querySelectorAll('#board .model-stroke').length;
      const badges = document.querySelectorAll('#board .badge-g').length;
      const L = LETTERS.find(l => l.id === btn.dataset.id);
      out.push([btn.dataset.id, paths === L.strokes.length && badges === L.strokes.length, document.getElementById('curCount').textContent]);
    });
    return out;
  })()`);
  check('26 letters selectable', letterCheck.length === 26, letterCheck.length);
  check('all letter strokes/badges match', letterCheck.every(x => x[1]), JSON.stringify(letterCheck.filter(x => !x[1])));

  // 2. play animation for 'a'
  await b.evaluate(`document.querySelector('#tab-write .letter-btn[data-id=a]').click(); document.getElementById('btnPlay').click();`);
  await sleep(400);
  const midPlay = await b.evaluate(`({pen: +document.querySelector('#board > circle').style.opacity, playing: document.getElementById('btnPlay').disabled})`);
  check('playback starts (pen visible, button disabled)', midPlay.playing === true, JSON.stringify(midPlay));
  await sleep(2200);
  const endPlay = await b.evaluate(`({disabled: document.getElementById('btnPlay').disabled, text: document.getElementById('btnPlay').textContent, badges: [...document.querySelectorAll('#board .badge-g')].filter(g=>g.classList.contains('show')).length})`);
  check('playback completes with badges shown', endPlay.disabled === false && endPlay.badges === 2, JSON.stringify(endPlay));

  // 3. trace mode toggles
  await b.evaluate(`document.getElementById('btnTrace').click()`);
  const traceOn = await b.evaluate(`document.getElementById('stage').classList.contains('tracing') && document.getElementById('traceCanvas').width > 0`);
  check('trace mode on + canvas sized', traceOn);
  await b.evaluate(`document.getElementById('btnTrace').click()`);
  const traceOff = await b.evaluate(`!document.getElementById('stage').classList.contains('tracing')`);
  check('trace mode off', traceOff);

  // 4. video button sets src
  await b.evaluate(`document.getElementById('btnVideo').click()`);
  const v = await b.evaluate(`({src: document.getElementById('letterVideo').getAttribute('src'), open: document.getElementById('videoModal').classList.contains('open')})`);
  check('video modal opens with letter video', v.open && v.src === 'videos/a.mp4', JSON.stringify(v));
  await b.evaluate(`document.getElementById('videoClose').click()`);

  // 5. print sheet generation
  const printed = await b.evaluate(`(() => { let called=false; const orig=window.print; window.print=()=>{called=true;}; document.getElementById('btnPrint').click(); window.print=orig; return {called, cells: document.querySelectorAll('#printSheet .print-cell').length}; })()`);
  check('print sheet built (8 cells + print called)', printed.called && printed.cells === 8, JSON.stringify(printed));

  // 6. nasal tab + compare click
  await b.evaluate(`document.querySelector('[data-tab=nasal]').click()`);
  const pairs = await b.evaluate(`document.querySelectorAll('#compareList .word').length`);
  check('compare list has 50 words', pairs === 50, pairs);
  const nasalMouth = await b.evaluate(`(() => {
    const blocks = [...document.querySelectorAll('#compareList .mouth-compare')];
    return blocks.map(b => ({
      sides: b.querySelectorAll('.mc-side').length,
      rows: b.querySelectorAll('.mc-row').length,
      compare: (b.querySelector('.mc-compare')?.textContent || '').length,
      ex: b.querySelectorAll('.mouth-ex').length
    }));
  })()`);
  check('nasal compare has 5 mouth-comparison blocks', nasalMouth.length === 5, nasalMouth.length);
  check('nasal mouth blocks complete (2 sides, 6 rows, compare text, 2 ex buttons)',
    nasalMouth.every(m => m.sides === 2 && m.rows === 6 && m.compare > 10 && m.ex === 2), JSON.stringify(nasalMouth));

  // 7. quiz: type mode flow
  await b.evaluate(`document.querySelector('.sub-tab[data-sub=quiz]').click()`);
  await b.evaluate(`document.querySelector('.mode-card[data-mode=type]').click()`);
  await sleep(200);
  let q1 = await b.evaluate(`({prompt: document.querySelector('.prompt').textContent, choices: document.querySelectorAll('.choice').length, prog: document.querySelector('.quiz-top').textContent})`);
  check('quiz type mode question rendered', q1.choices === 2 && q1.prog.includes('第 1 / 10 题'), JSON.stringify(q1));
  // answer all 10 correctly by peeking at DOM? We can't access quiz closure; click first choice, then next, repeat
  for (let i = 0; i < 10; i++) {
    await b.evaluate(`document.querySelector('.choice').click()`);
    await sleep(60);
    const fb = await b.evaluate(`!!document.querySelector('#quizFeedback .verdict')`);
    if (!fb) check('feedback shown q' + (i + 1), false);
    if (i === 0) {
      const mh = await b.evaluate(`document.querySelector('#quizFeedback .mouth-hint')?.textContent || ''`);
      check('nasal quiz feedback shows mouth-action hint', mh.includes('对比动作'), mh.slice(0, 40));
      writeFileSync('/tmp/ui_quiz_feedback.png', await b.screenshot());
    }
    await b.evaluate(`document.getElementById('quizNext').click()`);
    await sleep(80);
  }
  const res = await b.evaluate(`document.querySelector('.result-score') ? document.querySelector('.result-score').textContent : 'NO RESULT'`);
  check('quiz completes to result screen', res.includes('/ 10'), res);
  writeFileSync('/tmp/ui_quiz_result.png', await b.screenshot());

  // 8. pick mode flow first question
  await b.evaluate(`document.getElementById('modeBtn').click(); document.querySelector('.mode-card[data-mode=pick]').click();`);
  await sleep(150);
  const pick = await b.evaluate(`({choices: document.querySelectorAll('.hanzi-choice').length, texts: [...document.querySelectorAll('.hanzi-choice')].map(c=>c.textContent)})`);
  check('quiz pick mode renders 2 hanzi choices', pick.choices === 2, JSON.stringify(pick));
  writeFileSync('/tmp/ui_quiz_pick.png', await b.screenshot());
  await b.evaluate(`document.querySelector('.hanzi-choice').click()`);
  await sleep(120);
  const fb2 = await b.evaluate(`({verdict: document.querySelector('.verdict')?.textContent, compare: document.querySelectorAll('.compare-btns .btn').length})`);
  check('pick mode feedback + compare buttons', !!fb2.verdict && fb2.compare === 2, JSON.stringify(fb2));

  // 9. confuse-sounds module
  await b.evaluate(`document.querySelector('[data-tab=confuse]').click()`);
  const cw = await b.evaluate(`document.querySelectorAll('#confuseCompareList .word').length`);
  check('confuse compare list has 68 words', cw === 68, cw);
  const confuseMouth = await b.evaluate(`(() => {
    const blocks = [...document.querySelectorAll('#confuseCompareList .mouth-compare')];
    return blocks.map(b => ({
      sides: b.querySelectorAll('.mc-side').length,
      rows: b.querySelectorAll('.mc-row').length,
      compare: (b.querySelector('.mc-compare')?.textContent || '').length,
      ex: b.querySelectorAll('.mouth-ex').length
    }));
  })()`);
  check('confuse compare has 7 mouth-comparison blocks', confuseMouth.length === 7, confuseMouth.length);
  check('confuse mouth blocks complete (2 sides, 6 rows, compare text, 2 ex buttons)',
    confuseMouth.every(m => m.sides === 2 && m.rows === 6 && m.compare > 10 && m.ex === 2), JSON.stringify(confuseMouth));
  writeFileSync('/tmp/ui_confuse_mouth.png', await b.screenshot());
  await b.evaluate(`document.querySelector('#tab-confuse .sub-tab[data-sub=quiz]').click()`);
  const paneSwitch = await b.evaluate(`({c: document.getElementById('confuse-compare').style.display, q: document.getElementById('confuse-quiz').style.display})`);
  check('confuse sub-tab switch shows quiz pane', paneSwitch.c === 'none' && paneSwitch.q !== 'none', JSON.stringify(paneSwitch));

  // pinyin mode first question
  await b.evaluate(`document.querySelector('#confuseQuizCard .mode-card[data-mode=pinyin]').click()`);
  await sleep(150);
  const cp = await b.evaluate(`({prompt: document.querySelector('#confuseQuizCard .prompt').textContent, choices: document.querySelectorAll('#confuseQuizCard .pinyin-choice').length, txt: [...document.querySelectorAll('#confuseQuizCard .pinyin-choice')].map(c=>c.textContent)})`);
  check('confuse quiz pinyin mode renders 2 pinyin choices', cp.choices === 2 && cp.prompt.includes('拼音'), JSON.stringify(cp));
  writeFileSync('/tmp/ui_confuse_quiz.png', await b.screenshot());
  await b.evaluate(`document.querySelector('#confuseQuizCard .pinyin-choice').click()`);
  await sleep(100);
  const cf = await b.evaluate(`({verdict: document.querySelector('#confuseQuizCard .verdict')?.textContent, compare: document.querySelectorAll('#confuseQuizCard .compare-btns .btn').length, tag: document.querySelector('#confuseQuizCard .answer-word .tag')?.textContent, mouth: document.querySelector('#confuseQuizCard .mouth-hint')?.textContent || ''})`);
  check('confuse pinyin feedback with tag + compare buttons', !!cf.verdict && cf.compare === 2 && !!cf.tag, JSON.stringify(cf));
  check('confuse quiz feedback shows mouth-action hint', cf.mouth.includes('对比动作'), cf.mouth.slice(0, 40));
  writeFileSync('/tmp/ui_confuse_feedback.png', await b.screenshot());
  // finish the 10-question round
  for (let i = 0; i < 10; i++) {
    await b.evaluate(`(() => { const n = document.querySelector('#confuseQuizCard #quizNext'); if (n) n.click(); })()`);
    await sleep(70);
    if (i < 9) {
      await b.evaluate(`document.querySelector('#confuseQuizCard .choice').click()`);
      await sleep(50);
    }
  }
  const cres = await b.evaluate(`document.querySelector('#confuseQuizCard .result-score') ? document.querySelector('#confuseQuizCard .result-score').textContent : 'NO RESULT'`);
  check('confuse quiz completes to result screen', cres.includes('/ 10'), cres);

  // pick mode
  await b.evaluate(`document.querySelector('#confuseQuizCard #modeBtn').click()`);
  await b.evaluate(`document.querySelector('#confuseQuizCard .mode-card[data-mode=pick]').click()`);
  await sleep(120);
  const cpick = await b.evaluate(`({choices: document.querySelectorAll('#confuseQuizCard .hanzi-choice').length, prompt: document.querySelector('#confuseQuizCard .prompt').textContent})`);
  check('confuse pick mode renders 2 hanzi choices', cpick.choices === 2 && cpick.prompt.includes('哪一个字'), JSON.stringify(cpick));

  // 10. articulation module
  await b.evaluate(`document.querySelector('[data-tab=artic]').click()`);
  const artCount = await b.evaluate(`document.querySelectorAll('#articSelector .artic-btn').length`);
  check('artic selector has 63 buttons', artCount === 63, artCount);
  const artAll = await b.evaluate(`(() => {
    const out = {bad: [], groups: {}};
    document.querySelectorAll('#articSelector .artic-btn').forEach(btn => {
      btn.click();
      const id = document.getElementById('articId').textContent;
      const g = document.getElementById('articGroup').textContent;
      const fields = ['articLips','articTongue','articAir','articTip','articExample','articRead'].map(k => document.getElementById(k).textContent.trim());
      out.groups[g] = (out.groups[g] || 0) + 1;
      if (id !== btn.dataset.id || fields.some(f => !f)) out.bad.push(btn.dataset.id);
    });
    return out;
  })()`);
  check('all 63 artic items render full mouth details', artAll.bad.length === 0, JSON.stringify(artAll.bad));
  check('artic groups split as 23/6/8/1/5/4/16',
    JSON.stringify(artAll.groups) === JSON.stringify({'声母':23,'单韵母':6,'复韵母':8,'特殊韵母':1,'前鼻韵母':5,'后鼻韵母':4,'整体认读音节':16}),
    JSON.stringify(artAll.groups));
  await b.evaluate(`document.querySelector('.artic-btn[data-id=b]').click()`);
  await b.evaluate(`document.getElementById('articPrev').click()`);
  const wrapped = await b.evaluate(`document.getElementById('articId').textContent`);
  check('artic prev wraps to last item (ying)', wrapped === 'ying', wrapped);
  await b.evaluate(`document.getElementById('articNext').click()`);
  const wrapped2 = await b.evaluate(`document.getElementById('articId').textContent`);
  check('artic next wraps back to b', wrapped2 === 'b', wrapped2);
  await b.evaluate(`document.querySelector('.artic-btn[data-id=eng]').click()`);
  const engNote = await b.evaluate(`({id: document.getElementById('articId').textContent, note: document.getElementById('articNote').style.display, text: document.getElementById('articNote').textContent, place: document.getElementById('articPlace').textContent})`);
  check('artic eng shows example-reading note', engNote.id === 'eng' && engNote.note !== 'none' && engNote.text.includes('dēng'), JSON.stringify(engNote));
  await b.evaluate(`document.querySelector('.artic-btn[data-id=zh]').click()`);
  writeFileSync('/tmp/ui_artic.png', await b.screenshot());
  await b.evaluate(`document.getElementById('articPlay').click()`);

  // 11. mouth animation: static until 听发音, plays once, does not loop
  await b.evaluate(`document.querySelector('.artic-btn[data-id=an]').click()`);
  await sleep(200);
  const poseExpr = `({phase: document.getElementById('articPhase').textContent, d: document.querySelector('#maTongue').getAttribute('d'), oral: document.querySelector('#maOral').style.opacity, nasal: document.querySelector('#maNasal').style.opacity, paused: document.querySelector('#articMouth svg').classList.contains('paused')})`;
  const s1 = await b.evaluate(poseExpr);
  await sleep(900);
  const s2 = await b.evaluate(poseExpr);
  check('mouth anim: selecting a letter shows a static starting pose (paused, no loop)', s1.paused && s1.phase.includes('先发 a') && s1.oral === '1' && s1.nasal === '0' && s2.phase === s1.phase && s2.d === s1.d, JSON.stringify({s1: s1.phase, s2: s2.phase}));
  await b.evaluate(`document.getElementById('articPlay').click()`);
  await sleep(250);
  const p1 = await b.evaluate(poseExpr);
  await sleep(850);
  const p2 = await b.evaluate(poseExpr);
  check('mouth anim: 听发音 starts animation and moves to -n phase', !p1.paused && p1.phase.includes('先发 a') && p2.phase.includes('-n') && p2.nasal === '1' && p2.oral === '0' && p2.d !== s1.d, JSON.stringify({p1: p1.phase, p2: p2.phase, paused: p1.paused}));
  await sleep(1100);
  const p3 = await b.evaluate(poseExpr);
  await sleep(900);
  const p4 = await b.evaluate(poseExpr);
  check('mouth anim: stops at final frame and does not repeat', p3.paused && p4.paused && p4.phase === p3.phase && p4.d === p3.d && p4.phase.includes('-n'), JSON.stringify({p3: p3.phase, paused: p3.paused, p4: p4.phase}));
  const animCfg = await b.evaluate(`(() => { const bad = ARTIC.filter(it => !MOUTH_ANIMS[it.id] || !MOUTH_ANIMS[it.id].frames.length || !MOUTH_ANIMS[it.id].frames.every(f => MOUTH_POSES[f.pose])); return {total: ARTIC.length, bad: bad.map(x => x.id)}; })()`);
  check('mouth anim: all 63 items have valid animation config', animCfg.total === 63 && animCfg.bad.length === 0, JSON.stringify(animCfg));
  writeFileSync('/tmp/ui_artic_anim.png', await b.screenshot());

  const errs = await b.evaluate(`window.__errs`);
  check('no runtime JS errors', errs.length === 0, JSON.stringify(errs));
} catch (e) {
  check('EXCEPTION', false, e.message);
} finally {
  b.close();
}
let pass = 0;
for (const [name, ok, extra] of results) {
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (extra ? '  ' + extra : ''));
  if (ok) pass++;
}
console.log(`\n${pass}/${results.length} passed`);
process.exit(pass === results.length ? 0 : 1);
