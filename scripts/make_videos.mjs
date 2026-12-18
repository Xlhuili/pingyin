// Render stroke-order MP4 videos for every pinyin letter using headless Chromium + ffmpeg.
// Usage: node scripts/make_videos.mjs [letterId ...]
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, rmSync, renameSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { launch } from './cdp.mjs';

const fileSlug = id => id === 'ü' ? 'v' : id;

const FPS = 30;
const only = process.argv.slice(2);
const url = `file://${process.cwd()}/video.html`;
mkdirSync('videos', { recursive: true });
mkdirSync('videos/tmp', { recursive: true });

const b = await launch(url, { width: 720, height: 720, port: 9470 });
const sleep = ms => new Promise(r => setTimeout(r, ms));

try {
  await b.waitFor('document.readyState === "complete" && typeof window.__getTotal === "function"');
  const ids = await b.evaluate('LETTERS.map(l => l.id)').then(a => only.length ? a.filter(x => only.includes(x)) : a);
  console.log('rendering', ids.length, 'videos');

  for (const id of ids) {
    const total = await b.evaluate(`window.__getTotal('${id}')`);
    const frames = Math.ceil(total * FPS);
    const rawOut = `videos/${id}.mp4`;
    const out = `videos/${fileSlug(id)}.mp4`;
    const ff = spawn('ffmpeg', [
      '-y', '-loglevel', 'error',
      '-f', 'image2pipe', '-vcodec', 'png', '-framerate', String(FPS), '-i', '-',
      '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-preset', 'medium',
      '-movflags', '+faststart', out
    ], { stdio: ['pipe', 'inherit', 'inherit'] });
    const ffDone = new Promise((res, rej) => {
      ff.on('close', code => code === 0 ? res() : rej(new Error('ffmpeg exit ' + code + ' for ' + id)));
    });

    for (let i = 0; i < frames; i++) {
      const t = i / FPS;
      await b.evaluate(`window.__setFrame('${id}', ${t})`);
      const png = await b.screenshot();
      if (!ff.stdin.write(png)) await new Promise(r => ff.stdin.once('drain', r));
      if (i === Math.floor(frames * 0.45) && (id === 'a' || id === 'm' || id === 'j')) {
        writeFileSync(`videos/tmp/frame_${id}.png`, png);
      }
    }
    ff.stdin.end();
    await ffDone;
    if (rawOut !== out && existsSync(rawOut)) renameSync(rawOut, out);
    console.log(id, 'total', total.toFixed(2) + 's', frames, 'frames →', out);
  }

  if (!only.length) {
    // concat all (absolute paths so the list's directory doesn't matter)
    const list = ids.map(id => `file '${resolve('videos', fileSlug(id) + '.mp4')}'`).join('\n') + '\n';
    writeFileSync('videos/tmp/list.txt', list);
    await new Promise((res, rej) => {
      const c = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', 'videos/tmp/list.txt', '-c', 'copy', '-movflags', '+faststart', 'videos/all.mp4'], { stdio: 'inherit' });
      c.on('close', code => code === 0 ? res() : rej(new Error('concat exit ' + code)));
    });
    console.log('concatenated → videos/all.mp4');
  }
} finally {
  b.close();
  if (!only.length) rmSync('videos/tmp', { recursive: true, force: true });
}
