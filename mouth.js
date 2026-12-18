// 发音口型动画：口腔剖面（侧视）姿态与动画配置
// 舌头用 5 个可变关键点描述：[舌尖, 舌叶(前部), 舌面中部, 舌后部, 舌根]
// 嘴唇用 { open: 张口高度, rx: 正面唇形半宽, out: 侧面嘴唇前突量 } 描述
const MOUTH_POSES = {
  rest:          { t:[[152,180],[178,178],[208,177],[240,172],[262,158]], lips:{open:4,  rx:28, out:0} },
  closed:        { t:[[152,179],[178,177],[208,176],[240,172],[262,158]], lips:{open:0.6,rx:28, out:0} },
  teethLip:      { t:[[152,180],[178,178],[208,177],[240,172],[262,158]], lips:{open:2,  rx:28, out:0} },
  low:           { t:[[150,184],[176,181],[206,178],[240,172],[262,156]], lips:{open:16, rx:30, out:0} },
  oPose:         { t:[[152,182],[178,178],[206,170],[238,152],[260,132]], lips:{open:10, rx:17, out:3} },
  backHigh:      { t:[[154,182],[180,178],[212,166],[242,142],[262,126]], lips:{open:7,  rx:11, out:6} },
  halfSpread:    { t:[[152,180],[178,172],[206,158],[238,148],[264,140]], lips:{open:10, rx:27, out:0} },
  frontHigh:     { t:[[154,178],[180,152],[196,126],[232,140],[260,158]], lips:{open:5,  rx:30, out:0} },
  frontHighRound:{ t:[[154,178],[180,152],[196,126],[232,140],[260,158]], lips:{open:6,  rx:11, out:5} },
  palatal:       { t:[[154,178],[182,148],[198,123],[234,132],[262,156]], lips:{open:5,  rx:28, out:0} },
  tipUp:         { t:[[190,132],[180,148],[200,172],[236,178],[264,164]], lips:{open:5,  rx:28, out:0} },
  tipBack:       { t:[[206,126],[192,144],[214,164],[244,174],[264,162]], lips:{open:6,  rx:26, out:1} },
  flatFront:     { t:[[186,138],[184,152],[210,168],[240,176],[264,162]], lips:{open:5,  rx:28, out:0} },
  curl:          { t:[[198,130],[186,142],[206,158],[238,150],[262,142]], lips:{open:8,  rx:26, out:0} },
  rootUp:        { t:[[152,182],[178,178],[208,170],[238,144],[258,122]], lips:{open:6,  rx:28, out:0} },
  nasalN:        { t:[[190,132],[180,148],[200,172],[236,178],[264,164]], lips:{open:5,  rx:26, out:0} },
  nasalNG:       { t:[[152,182],[178,178],[206,172],[238,150],[258,128]], lips:{open:11, rx:25, out:0} }
};

// 每个拼音的动作帧：pose 姿态、hold 停留毫秒、air(oral|nasal|none)、label 当前动作说明
const MOUTH_ANIMS = {
  // ===== 声母 =====
  b: { voiced:false, frames:[{pose:'closed',hold:650,air:'none',label:'双唇紧闭，憋住气'},{pose:'rest',hold:950,air:'oral',label:'双唇突然张开，较弱的气流冲出'}] },
  p: { voiced:false, frames:[{pose:'closed',hold:650,air:'none',label:'双唇紧闭，憋住气'},{pose:'rest',hold:950,air:'oral',label:'双唇突然张开，很强的气流喷出'}] },
  m: { voiced:true,  frames:[{pose:'closed',hold:1600,air:'nasal',label:'双唇紧闭，气流从鼻腔出来，声带振动'}] },
  f: { voiced:false, frames:[{pose:'teethLip',hold:1600,air:'oral',label:'上牙轻咬下唇，气流从缝隙挤出'}] },
  d: { voiced:false, frames:[{pose:'tipUp',hold:650,air:'none',label:'舌尖抵住上齿龈，憋住气'},{pose:'rest',hold:950,air:'oral',label:'舌尖突然松开，较弱的气流冲出'}] },
  t: { voiced:false, frames:[{pose:'tipUp',hold:650,air:'none',label:'舌尖抵住上齿龈，憋住气'},{pose:'rest',hold:950,air:'oral',label:'舌尖突然松开，很强的气流冲出'}] },
  n: { voiced:true,  frames:[{pose:'tipUp',hold:1600,air:'nasal',label:'舌尖抵住上齿龈，气流从鼻腔出来，声带振动'}] },
  l: { voiced:true,  frames:[{pose:'tipUp',hold:1600,air:'oral',label:'舌尖抵住上齿龈，气流从舌头两边流出，声带振动'}] },
  g: { voiced:false, frames:[{pose:'rootUp',hold:650,air:'none',label:'舌根抬起抵住软腭，憋住气'},{pose:'rest',hold:950,air:'oral',label:'舌根突然松开，较弱的气流冲出'}] },
  k: { voiced:false, frames:[{pose:'rootUp',hold:650,air:'none',label:'舌根抬起抵住软腭，憋住气'},{pose:'rest',hold:950,air:'oral',label:'舌根突然松开，很强的气流冲出'}] },
  h: { voiced:false, frames:[{pose:'rootUp',hold:1600,air:'oral',label:'舌根靠近软腭留窄缝，气流摩擦挤出'}] },
  j: { voiced:false, frames:[{pose:'palatal',hold:650,air:'none',label:'舌面前部贴住硬腭前部，憋住气'},{pose:'palatal',hold:950,air:'oral',label:'微微松开留窄缝，较弱的气流挤出'}] },
  q: { voiced:false, frames:[{pose:'palatal',hold:650,air:'none',label:'舌面前部贴住硬腭前部，憋住气'},{pose:'palatal',hold:950,air:'oral',label:'微微松开留窄缝，很强的气流挤出'}] },
  x: { voiced:false, frames:[{pose:'palatal',hold:1600,air:'oral',label:'舌面前部靠近硬腭前部留窄缝，气流挤出'}] },
  zh:{ voiced:false, frames:[{pose:'tipBack',hold:650,air:'none',label:'舌尖翘起抵住硬腭前部，憋住气'},{pose:'tipBack',hold:950,air:'oral',label:'松开留窄缝，较弱的气流挤出'}] },
  ch:{ voiced:false, frames:[{pose:'tipBack',hold:650,air:'none',label:'舌尖翘起抵住硬腭前部，憋住气'},{pose:'tipBack',hold:950,air:'oral',label:'松开留窄缝，很强的气流冲出'}] },
  sh:{ voiced:false, frames:[{pose:'tipBack',hold:1600,air:'oral',label:'舌尖翘起靠近硬腭前部，气流从窄缝挤出'}] },
  r: { voiced:true,  frames:[{pose:'tipBack',hold:1600,air:'oral',label:'舌尖翘起靠近硬腭前部，气流摩擦，声带振动'}] },
  z: { voiced:false, frames:[{pose:'flatFront',hold:650,air:'none',label:'舌尖平伸抵住上齿背，憋住气'},{pose:'flatFront',hold:950,air:'oral',label:'松开留窄缝，较弱的气流挤出'}] },
  c: { voiced:false, frames:[{pose:'flatFront',hold:650,air:'none',label:'舌尖平伸抵住上齿背，憋住气'},{pose:'flatFront',hold:950,air:'oral',label:'松开留窄缝，很强的气流冲出'}] },
  s: { voiced:false, frames:[{pose:'flatFront',hold:1600,air:'oral',label:'舌尖平伸靠近上齿背留窄缝，气流挤出'}] },
  y: { voiced:true,  frames:[{pose:'frontHigh',hold:1600,air:'oral',label:'口型像 i：嘴角展开，舌面前部抬起'}] },
  w: { voiced:true,  frames:[{pose:'backHigh',hold:1600,air:'oral',label:'口型像 u：双唇撮圆前突，舌根抬起'}] },

  // ===== 单韵母 =====
  a: { voiced:true, frames:[{pose:'low',hold:1600,air:'oral',label:'嘴巴张大，舌面放低放平'}] },
  o: { voiced:true, frames:[{pose:'oPose',hold:1600,air:'oral',label:'嘴巴半张、双唇收圆，舌根微抬'}] },
  e: { voiced:true, frames:[{pose:'halfSpread',hold:1600,air:'oral',label:'嘴巴半张、嘴角展开，舌根微抬'}] },
  i: { voiced:true, frames:[{pose:'frontHigh',hold:1600,air:'oral',label:'嘴角展开、牙齿对齐，舌面前部抬高'}] },
  u: { voiced:true, frames:[{pose:'backHigh',hold:1600,air:'oral',label:'双唇收拢成小圆孔前突，舌根抬高'}] },
  'ü':{ voiced:true, frames:[{pose:'frontHighRound',hold:1600,air:'oral',label:'双唇撮成小圆孔，舌面前部高高抬起'}] },

  // ===== 复韵母 =====
  ai:{ voiced:true, frames:[{pose:'low',hold:750,air:'oral',label:'先发 a：张大嘴'},{pose:'frontHigh',hold:900,air:'oral',label:'迅速滑向 i：嘴角展开，嘴变小'}] },
  ei:{ voiced:true, frames:[{pose:'halfSpread',hold:700,air:'oral',label:'先发 e：嘴半张、嘴角展开'},{pose:'frontHigh',hold:900,air:'oral',label:'迅速滑向 i：嘴角更展开'}] },
  ui:{ voiced:true, frames:[{pose:'backHigh',hold:600,air:'oral',label:'先发 u：双唇撮圆'},{pose:'halfSpread',hold:480,air:'oral',label:'轻短地发 e：嘴半张'},{pose:'frontHigh',hold:750,air:'oral',label:'滑向 i：嘴角展开'}] },
  ao:{ voiced:true, frames:[{pose:'low',hold:750,air:'oral',label:'先发 a：张大嘴'},{pose:'oPose',hold:900,air:'oral',label:'迅速滑向 o：双唇收圆'}] },
  ou:{ voiced:true, frames:[{pose:'oPose',hold:750,air:'oral',label:'先发 o：双唇收圆'},{pose:'backHigh',hold:900,air:'oral',label:'滑向 u：嘴唇收得更小更圆'}] },
  iu:{ voiced:true, frames:[{pose:'frontHigh',hold:600,air:'oral',label:'先发 i：嘴角展开'},{pose:'oPose',hold:480,air:'oral',label:'发 o：双唇收圆'},{pose:'backHigh',hold:750,air:'oral',label:'收 u：嘴唇更圆、舌根抬起'}] },
  ie:{ voiced:true, frames:[{pose:'frontHigh',hold:650,air:'oral',label:'先发 i：嘴角展开'},{pose:'halfSpread',hold:900,air:'oral',label:'滑向 e：嘴半张、嘴角仍展开'}] },
  'üe':{ voiced:true, frames:[{pose:'frontHighRound',hold:650,air:'oral',label:'先发 ü：撮圆唇'},{pose:'halfSpread',hold:900,air:'oral',label:'滑向 e：嘴唇展开、嘴半张'}] },

  // ===== 特殊韵母 =====
  er:{ voiced:true, frames:[{pose:'curl',hold:1600,air:'oral',label:'发 e 的同时，舌尖向上卷起'}] },

  // ===== 前鼻韵母 =====
  an:{ voiced:true, frames:[{pose:'low',hold:800,air:'oral',label:'先发 a：张大嘴'},{pose:'nasalN',hold:950,air:'nasal',label:'收尾 -n：舌尖抵住上齿龈，嘴巴收扁'}] },
  en:{ voiced:true, frames:[{pose:'halfSpread',hold:750,air:'oral',label:'先发 e：嘴半张'},{pose:'nasalN',hold:950,air:'nasal',label:'收尾 -n：舌尖抵住上齿龈，嘴巴收小'}] },
  in:{ voiced:true, frames:[{pose:'frontHigh',hold:750,air:'oral',label:'先发 i：嘴角展开、牙齿对齐'},{pose:'nasalN',hold:950,air:'nasal',label:'收尾 -n：舌尖抵住上齿龈'}] },
  un:{ voiced:true, frames:[{pose:'backHigh',hold:560,air:'oral',label:'先发 u：双唇撮圆'},{pose:'halfSpread',hold:440,air:'oral',label:'轻短地发 e：嘴半张'},{pose:'nasalN',hold:850,air:'nasal',label:'收尾 -n：舌尖抵住上齿龈'}] },
  'ün':{ voiced:true, frames:[{pose:'frontHighRound',hold:750,air:'oral',label:'先发 ü：撮圆唇'},{pose:'nasalN',hold:950,air:'nasal',label:'收尾 -n：舌尖抵住上齿龈'}] },

  // ===== 后鼻韵母 =====
  ang:{ voiced:true, frames:[{pose:'low',hold:800,air:'oral',label:'先发 a：张大嘴'},{pose:'nasalNG',hold:950,air:'nasal',label:'收尾 -ng：舌根抵住软腭，嘴巴仍张开'}] },
  eng:{ voiced:true, frames:[{pose:'halfSpread',hold:750,air:'oral',label:'先发 e：嘴半张'},{pose:'nasalNG',hold:950,air:'nasal',label:'收尾 -ng：舌根抵住软腭，嘴巴不闭'}] },
  ing:{ voiced:true, frames:[{pose:'frontHigh',hold:750,air:'oral',label:'先发 i：嘴角展开、牙齿对齐'},{pose:'nasalNG',hold:950,air:'nasal',label:'收尾 -ng：舌根抵住软腭，舌尖放下'}] },
  ong:{ voiced:true, frames:[{pose:'oPose',hold:750,air:'oral',label:'先发 o：双唇收圆'},{pose:'nasalNG',hold:950,air:'nasal',label:'收尾 -ng：舌根抵住软腭，嘴唇保持圆形'}] },

  // ===== 整体认读音节 =====
  zhi:{ voiced:true, frames:[{pose:'tipBack',hold:650,air:'none',label:'舌尖翘起抵住硬腭前部'},{pose:'tipBack',hold:1000,air:'oral',label:'留窄缝，气流挤出，声带振动'}] },
  chi:{ voiced:true, frames:[{pose:'tipBack',hold:650,air:'none',label:'舌尖翘起抵住硬腭前部'},{pose:'tipBack',hold:1000,air:'oral',label:'很强的气流冲出，声带振动'}] },
  shi:{ voiced:true, frames:[{pose:'tipBack',hold:1600,air:'oral',label:'舌尖翘起靠近硬腭前部，气流摩擦，声带振动'}] },
  ri:{ voiced:true, frames:[{pose:'tipBack',hold:1600,air:'oral',label:'舌尖翘起靠近硬腭前部，气流摩擦，声带振动'}] },
  zi:{ voiced:true, frames:[{pose:'flatFront',hold:650,air:'none',label:'舌尖平伸抵住上齿背'},{pose:'flatFront',hold:1000,air:'oral',label:'留窄缝，气流挤出，声带振动'}] },
  ci:{ voiced:true, frames:[{pose:'flatFront',hold:650,air:'none',label:'舌尖平伸抵住上齿背'},{pose:'flatFront',hold:1000,air:'oral',label:'很强的气流冲出，声带振动'}] },
  si:{ voiced:true, frames:[{pose:'flatFront',hold:1600,air:'oral',label:'舌尖平伸靠近上齿背，气流摩擦，声带振动'}] },
  yi:{ voiced:true, frames:[{pose:'frontHigh',hold:1600,air:'oral',label:'口型同 i：嘴角展开，舌面前部抬高'}] },
  wu:{ voiced:true, frames:[{pose:'backHigh',hold:1600,air:'oral',label:'口型同 u：双唇撮圆前突，舌根抬高'}] },
  yu:{ voiced:true, frames:[{pose:'frontHighRound',hold:1600,air:'oral',label:'口型同 ü：撮圆唇，舌面前部抬高'}] },
  ye:{ voiced:true, frames:[{pose:'frontHigh',hold:650,air:'oral',label:'先发 i：嘴角展开'},{pose:'halfSpread',hold:900,air:'oral',label:'滑向 e：嘴半张'}] },
  yue:{ voiced:true, frames:[{pose:'frontHighRound',hold:650,air:'oral',label:'先发 ü：撮圆唇'},{pose:'halfSpread',hold:900,air:'oral',label:'滑向 e：嘴唇展开、嘴半张'}] },
  yuan:{ voiced:true, frames:[{pose:'frontHighRound',hold:560,air:'oral',label:'先发 ü：撮圆唇'},{pose:'low',hold:480,air:'oral',label:'滑向 a：张大嘴'},{pose:'nasalN',hold:850,air:'nasal',label:'收尾 -n：舌尖抵住上齿龈'}] },
  yin:{ voiced:true, frames:[{pose:'frontHigh',hold:700,air:'oral',label:'先发 i：嘴角展开'},{pose:'nasalN',hold:950,air:'nasal',label:'收尾 -n：舌尖抵住上齿龈'}] },
  yun:{ voiced:true, frames:[{pose:'frontHighRound',hold:700,air:'oral',label:'先发 ü：撮圆唇'},{pose:'nasalN',hold:950,air:'nasal',label:'收尾 -n：舌尖抵住上齿龈'}] },
  ying:{ voiced:true, frames:[{pose:'frontHigh',hold:700,air:'oral',label:'先发 i：嘴角展开、牙齿对齐'},{pose:'nasalNG',hold:950,air:'nasal',label:'收尾 -ng：舌根抵住软腭'}] }
};

(function(){
  'use strict';
  function lerp(a, b, k){ return a + (b - a) * k; }
  function catmullClosed(pts){
    let d = 'M ' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1);
    for (let i = 0; i < pts.length; i++) {
      const p0 = pts[(i - 1 + pts.length) % pts.length];
      const p1 = pts[i];
      const p2 = pts[(i + 1) % pts.length];
      const p3 = pts[(i + 2) % pts.length];
      const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
      const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += ' C ' + c1x.toFixed(1) + ' ' + c1y.toFixed(1) + ', ' + c2x.toFixed(1) + ' ' + c2y.toFixed(1) + ', ' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1);
    }
    return d + ' Z';
  }
  // 舌头完整轮廓点：5 个可变关键点 + 固定底部轮廓（贴着口底和咽腔）
  const TONGUE_BASE = [[284,212],[252,218],[214,216],[184,212],[158,202]];
  function tonguePts(t){
    return [ t[0], t[1], t[2], t[3], t[4], ...TONGUE_BASE ];
  }
  function tongueD(t){ return catmullClosed(tonguePts(t)); }
  function openCurve(pts){
    let d = 'M ' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1);
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
      const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
      const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += ' C ' + c1x.toFixed(1) + ' ' + c1y.toFixed(1) + ', ' + c2x.toFixed(1) + ' ' + c2y.toFixed(1) + ', ' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1);
    }
    return d;
  }
  // 内层肌肉轮廓（向中心缩小）
  function innerD(t){
    const pts = tonguePts(t);
    let cx = 0, cy = 0;
    pts.forEach(p => { cx += p[0]; cy += p[1]; });
    cx /= pts.length; cy /= pts.length;
    return catmullClosed(pts.map(p => [ cx + (p[0] - cx) * 0.84, cy + (p[1] - cy) * 0.84 ]));
  }
  // 舌面高光（沿舌面顶部）
  function highlightD(t){
    return openCurve([t[0], t[1], t[2], t[3], t[4]].map(p => [ p[0] + 3, Math.min(206, p[1] + 7) ]));
  }
  function lerpPose(pa, pb, k){
    return {
      t: pa.t.map((p, i) => [ lerp(p[0], pb.t[i][0], k), lerp(p[1], pb.t[i][1], k) ]),
      lips: {
        open: lerp(pa.lips.open, pb.lips.open, k),
        rx: lerp(pa.lips.rx, pb.lips.rx, k),
        out: lerp(pa.lips.out, pb.lips.out, k)
      }
    };
  }

  const FONT = 'PingFang SC, sans-serif';
  const TEETH_UP = [[141,124,11,15],[153,121,11,15],[165,119,11,15],[177,118,10,14]];
  const TEETH_DOWN = [[142,164,11,13],[154,165,11,13],[166,167,11,13],[178,169,10,13]];
  function teethSvg(rows){
    return rows.map(([x,y,w,h]) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="3" fill="#fff" stroke="#E8D5C4" stroke-width="1.5"/>').join('');
  }

  const SVG_MARKUP =
    '<svg viewBox="0 0 430 300" role="img" aria-label="口腔剖面动画">' +
    '<defs>' +
    '  <marker id="arrOral" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">' +
    '    <path d="M 0 0 L 10 5 L 0 10 z" fill="#3AA6F5"/></marker>' +
    '  <marker id="arrNasal" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">' +
    '    <path d="M 0 0 L 10 5 L 0 10 z" fill="#2FBF9B"/></marker>' +
    '  <linearGradient id="tongueGrad" x1="0" y1="0" x2="0" y2="1">' +
    '    <stop offset="0" stop-color="#FFB4AD"/><stop offset="1" stop-color="#EE8880"/>' +
    '  </linearGradient>' +
    '  <clipPath id="maFClip"><ellipse id="maFClipEl" cx="80" cy="112" rx="30" ry="12"/></clipPath>' +
    '</defs>' +

    // 正面口型（小窗）：看嘴唇形状
    '<text x="61" y="17" font-size="13" font-weight="600" fill="#B08A70" text-anchor="middle" font-family="' + FONT + '">正面口型</text>' +
    '<svg x="0" y="24" width="122" height="130" viewBox="0 0 160 170">' +
    '  <circle cx="16" cy="94" r="9" fill="#FFEBD9" stroke="#EBC3A6" stroke-width="3"/>' +
    '  <circle cx="144" cy="94" r="9" fill="#FFEBD9" stroke="#EBC3A6" stroke-width="3"/>' +
    '  <ellipse cx="80" cy="86" rx="64" ry="70" fill="#FFEBD9" stroke="#EBC3A6" stroke-width="3"/>' +
    '  <path d="M 16 78 Q 14 12 80 12 Q 146 12 144 78 Q 126 46 80 44 Q 34 46 16 78 Z" fill="#6B4A3A"/>' +
    '  <path d="M 46 70 Q 56 64 66 69" fill="none" stroke="#6B4A3A" stroke-width="2.6" stroke-linecap="round"/>' +
    '  <path d="M 94 69 Q 104 64 114 70" fill="none" stroke="#6B4A3A" stroke-width="2.6" stroke-linecap="round"/>' +
    '  <ellipse cx="56" cy="83" rx="4.2" ry="5.2" fill="#4A3A2E"/><ellipse cx="104" cy="83" rx="4.2" ry="5.2" fill="#4A3A2E"/>' +
    '  <circle cx="57.4" cy="81.4" r="1.3" fill="#fff"/><circle cx="105.4" cy="81.4" r="1.3" fill="#fff"/>' +
    '  <path d="M 80 90 Q 76 97 82 99" fill="none" stroke="#D9A587" stroke-width="2.2" stroke-linecap="round"/>' +
    '  <ellipse cx="38" cy="106" rx="9" ry="5.5" fill="#FFC4BA" opacity=".75"/>' +
    '  <ellipse cx="122" cy="106" rx="9" ry="5.5" fill="#FFC4BA" opacity=".75"/>' +
    '  <ellipse id="maFLipOut" cx="80" cy="112" rx="36" ry="20" fill="#F47F7F" stroke="#D9605F" stroke-width="2.5"/>' +
    '  <ellipse id="maFMouth" cx="80" cy="112" rx="30" ry="12" fill="#7A3341"/>' +
    '  <g clip-path="url(#maFClip)">' +
    '    <rect id="maFTeeth" x="53" y="101" width="54" height="8" rx="3" fill="#fff"/>' +
    '    <ellipse id="maFTongue" cx="80" cy="125" rx="26" ry="11" fill="#F08A82"/>' +
    '  </g>' +
    '</svg>' +

    // 侧面剖面：透明皮肤
    '<path d="M 230 28 C 168 28 130 64 126 102 C 125 110 130 114 137 116 C 131 121 116 130 107 137 C 102 142 105 147 116 148 C 124 149 130 149 136 150 L 148 152 L 154 172 L 138 178 C 128 182 122 192 128 202 C 136 214 158 218 182 218 C 188 236 188 260 184 290 L 308 290 C 310 252 324 224 338 198 C 352 152 350 100 322 64 C 302 40 266 28 230 28 Z" fill="#FFEFE0" stroke="#E4B996" stroke-width="3" stroke-linejoin="round"/>' +
    // 鼻腔
    '<path d="M 121 143 C 122 132 130 122 142 114 C 158 102 182 92 212 90 C 244 88 270 98 281 116 C 287 130 286 146 282 156 C 276 150 270 140 262 132 C 248 120 224 112 196 113 C 168 114 144 124 134 134 C 130 138 126 142 121 143 Z" fill="#EAF6FF" stroke="#B9DDF5" stroke-width="2"/>' +
    // 鼻腔中线（虚线）与鼻孔
    '<path id="maNasalMid" d="M 124 137 Q 136 122 158 110 Q 190 96 224 98 Q 254 102 268 122 Q 274 132 274 142" fill="none" stroke="#9CCBE8" stroke-width="1.4" stroke-dasharray="4 5" stroke-linecap="round" opacity=".8"/>' +
    '<ellipse cx="121" cy="144" rx="4.5" ry="2.2" fill="#C97F79" transform="rotate(8 121 144)"/>' +
    // 口腔暗腔 + 咽腔
    '<path d="M 122 156 Q 128 149 146 150 Q 154 126 182 114 Q 230 100 268 118 Q 292 130 293 160 L 292 232 L 262 232 Q 230 212 196 208 L 172 204 Q 154 192 146 172 Q 134 168 122 164 Q 116 160 122 156 Z" fill="#7A3341"/>' +
    '<path d="M 272 214 Q 280 240 282 280 L 302 280 Q 300 238 294 210 Z" fill="#7A3341"/>' +
    // 上颚：硬腭 + 可动软腭
    '<path d="M 142 134 Q 188 110 236 116" fill="none" stroke="#F3C7A4" stroke-width="10" stroke-linecap="round"/>' +
    '<path id="maVelum" d="M 236 116 Q 268 124 280 152" fill="none" stroke="#F7D6BC" stroke-width="9" stroke-linecap="round"/>' +
    // 舌头
    '<path id="maTongue" fill="url(#tongueGrad)" stroke="#DD6B65" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path id="maTongueInner" fill="none" stroke="#FFD4CE" stroke-width="2.2" opacity=".6"/>' +
    '<path id="maTongueHi" fill="none" stroke="#FFE9E6" stroke-width="4" stroke-linecap="round" opacity=".75"/>' +
    // 牙齿（上下各 4 颗）
    '<g id="maTeethUp">' + teethSvg(TEETH_UP) + '</g>' +
    '<g id="maTeethDown">' + teethSvg(TEETH_DOWN) + '</g>' +
    // 上下唇（侧面）
    '<path id="maLipUp" d="M 152 146 Q 134 142 118 146 Q 108 150 114 156 Q 124 160 144 158 Q 152 156 152 146 Z" fill="#F58E8E" stroke="#D9605F" stroke-width="2" stroke-linejoin="round"/>' +
    '<path id="maLipDown" d="M 150 168 Q 132 164 116 168 Q 106 173 114 180 Q 128 186 148 180 Q 154 176 150 168 Z" fill="#F58E8E" stroke="#D9605F" stroke-width="2" stroke-linejoin="round"/>' +
    // 声带振动光点
    '<circle id="maVoice" cx="291" cy="258" r="5.5" fill="#FFB020" stroke="#E09A12" stroke-width="1.5"/>' +
    // 气流箭头
    '<path id="maOral" class="air-arrow" d="M 266 196 Q 226 172 190 164 Q 150 158 112 158 Q 96 158 70 160" fill="none" stroke="#3AA6F5" stroke-width="4" stroke-dasharray="7 8" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#arrOral)"/>' +
    '<path id="maNasal" class="air-arrow" d="M 286 176 Q 284 140 268 120 Q 236 100 196 104 Q 156 106 134 126 Q 124 138 90 156" fill="none" stroke="#2FBF9B" stroke-width="4" stroke-dasharray="7 8" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#arrNasal)"/>' +
    // 标注
    '<line x1="196" y1="72" x2="196" y2="95" stroke="#9CCBE8" stroke-width="1.3" stroke-linecap="round"/>' +
    '<circle cx="196" cy="95" r="1.8" fill="#6E9FC4"/>' +
    '<text x="196" y="66" font-size="12.5" font-weight="600" fill="#6E9FC4" text-anchor="middle" font-family="' + FONT + '">鼻腔</text>' +
    '<text x="298" y="104" font-size="13" font-weight="600" fill="#8A6A55" font-family="' + FONT + '">上颚</text>' +
    '<text x="312" y="152" font-size="13" font-weight="600" fill="#8A6A55" font-family="' + FONT + '">软腭</text>' +
    '<text x="204" y="201" font-size="13" font-weight="600" fill="#A94A43" font-family="' + FONT + '">舌头</text>' +
    '<text x="310" y="263" font-size="12" font-weight="600" fill="#C98A00" font-family="' + FONT + '">声带</text>' +
    '</svg>';

  // container: 放 SVG 的 div; phaseEl: 显示当前动作说明; chipsEl: 气流/声带状态
  window.initMouthAnim = function(container, phaseEl, chipsEl){
    container.innerHTML = SVG_MARKUP;
    const svg = container.querySelector('svg');
    const refs = {
      tongue: svg.querySelector('#maTongue'),
      inner: svg.querySelector('#maTongueInner'),
      hi: svg.querySelector('#maTongueHi'),
      velum: svg.querySelector('#maVelum'),
      lipUp: svg.querySelector('#maLipUp'),
      lipDown: svg.querySelector('#maLipDown'),
      fLipOut: svg.querySelector('#maFLipOut'),
      fMouth: svg.querySelector('#maFMouth'),
      fClipEl: svg.querySelector('#maFClipEl'),
      fTeeth: svg.querySelector('#maFTeeth'),
      fTongue: svg.querySelector('#maFTongue'),
      oral: svg.querySelector('#maOral'),
      nasal: svg.querySelector('#maNasal'),
      nasalMid: svg.querySelector('#maNasalMid'),
      voice: svg.querySelector('#maVoice')
    };
    let currentId = null;
    let running = false;
    let rafId = 0;
    let t0 = 0;
    let lastKey = '';

    function applyFrame(f, prev, k){
      const anim = MOUTH_ANIMS[currentId];
      const pose = lerpPose(MOUTH_POSES[prev.pose], MOUTH_POSES[f.pose], k);
      refs.tongue.setAttribute('d', tongueD(pose.t));
      refs.inner.setAttribute('d', innerD(pose.t));
      refs.hi.setAttribute('d', highlightD(pose.t));
      const l = pose.lips;
      // 侧面上下唇：open 控制开合，out 控制前突（向前 = 向左）
      const dx = -l.out;
      const dy = (l.open - 6) / 2;
      refs.lipUp.setAttribute('transform', 'translate(' + dx.toFixed(1) + ',' + (-dy).toFixed(1) + ')');
      refs.lipDown.setAttribute('transform', 'translate(' + dx.toFixed(1) + ',' + dy.toFixed(1) + ')');
      // 正面口型：由同一组 lips 参数派生
      const irx = Math.max(2, l.rx);
      const iry = Math.max(0.8, l.open * 0.75);
      refs.fLipOut.setAttribute('rx', (irx + 6).toFixed(1));
      refs.fLipOut.setAttribute('ry', (iry + 8).toFixed(1));
      refs.fMouth.setAttribute('rx', irx.toFixed(1));
      refs.fMouth.setAttribute('ry', iry.toFixed(1));
      refs.fClipEl.setAttribute('rx', irx.toFixed(1));
      refs.fClipEl.setAttribute('ry', iry.toFixed(1));
      const tw = Math.max(2, 2 * irx - 6);
      refs.fTeeth.setAttribute('x', (80 - tw / 2).toFixed(1));
      refs.fTeeth.setAttribute('y', (112 - iry + 1).toFixed(1));
      refs.fTeeth.setAttribute('width', tw.toFixed(1));
      refs.fTeeth.setAttribute('height', Math.min(8, Math.max(1, iry * 0.75)).toFixed(1));
      refs.fTongue.setAttribute('cy', (112 + iry + 1).toFixed(1));
      refs.fTongue.setAttribute('rx', Math.max(1, irx - 4).toFixed(1));
      refs.fTongue.setAttribute('ry', Math.min(11, Math.max(1, iry * 0.9)).toFixed(1));
      // 软腭：口腔气流时抬起贴住咽后壁，鼻腔气流时放下
      const nasalK = lerp(prev.air === 'nasal' ? 1 : 0, f.air === 'nasal' ? 1 : 0, k);
      refs.velum.setAttribute('d',
        'M 236 116 Q ' + lerp(266, 268, nasalK).toFixed(1) + ' ' + lerp(112, 124, nasalK).toFixed(1) +
        ' ' + lerp(288, 280, nasalK).toFixed(1) + ' ' + lerp(132, 152, nasalK).toFixed(1));
      const air = f.air || 'oral';
      refs.oral.style.opacity = air === 'oral' ? 1 : 0;
      refs.nasal.style.opacity = air === 'nasal' ? 1 : 0;
      refs.nasalMid.style.opacity = air === 'nasal' ? 0 : 0.8;
      const key = f.label + '|' + air + '|' + (anim.voiced ? 1 : 0);
      if (key !== lastKey) {
        lastKey = key;
        phaseEl.textContent = f.label || '';
        const airText = air === 'oral' ? '口腔' : air === 'nasal' ? '鼻腔' : '憋住（暂时不出气）';
        chipsEl.textContent = '气流：' + airText + ' · 声带：' + (anim.voiced ? '振动 🔊' : '不振动 🔇');
        svg.classList.toggle('voiced', !!anim.voiced);
        refs.voice.style.display = anim.voiced ? '' : 'none';
      }
    }

    function render(elapsed){
      const anim = MOUTH_ANIMS[currentId];
      if (!anim) return;
      const frames = anim.frames;
      const total = frames.reduce((s, f) => s + f.hold, 0);
      let t = Math.max(0, Math.min(elapsed, total - 0.001));
      let i = 0;
      while (i < frames.length - 1 && t >= frames[i].hold) { t -= frames[i].hold; i++; }
      const f = frames[i];
      const prev = i > 0 ? frames[i - 1] : f;
      let k = 1;
      if (i > 0) {
        const TRANS = Math.min(380, f.hold * 0.55);
        const raw = Math.min(1, t / TRANS);
        k = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
      }
      applyFrame(f, prev, k);
    }

    function showStatic(){
      const anim = MOUTH_ANIMS[currentId];
      if (!anim) return;
      const frames = anim.frames;
      applyFrame(frames[0], frames[0], 1);
      svg.classList.add('paused');
    }

    function finish(){
      const anim = MOUTH_ANIMS[currentId];
      if (!anim) return;
      const frames = anim.frames;
      const last = frames[frames.length - 1];
      applyFrame(last, last, 1);
      running = false;
      cancelAnimationFrame(rafId);
      svg.classList.add('paused');
    }

    function loop(now){
      if (!running) return;
      const anim = MOUTH_ANIMS[currentId];
      if (!anim) { finish(); return; }
      const total = anim.frames.reduce((s, f) => s + f.hold, 0);
      const elapsed = now - t0;
      if (elapsed >= total) { finish(); return; }
      render(elapsed);
      rafId = requestAnimationFrame(loop);
    }

    // 选中某个拼音：只显示静止的起始口型，不自动播放
    function show(id){
      running = false;
      cancelAnimationFrame(rafId);
      currentId = id;
      lastKey = '';
      svg.classList.remove('paused');
      showStatic();
    }
    // 播放一次动画（不循环），播放完停在最后一帧
    function play(){
      if (!currentId) return;
      const anim = MOUTH_ANIMS[currentId];
      if (!anim) return;
      running = true;
      t0 = performance.now();
      lastKey = '';
      svg.classList.remove('paused');
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(loop);
    }
    function stop(){
      running = false;
      cancelAnimationFrame(rafId);
      svg.classList.add('paused');
    }
    return { show, play, stop };
  };
})();
