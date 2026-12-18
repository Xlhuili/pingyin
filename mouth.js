// 发音口型动画：口腔剖面（侧视）姿态与动画配置
// 舌头用 5 个可变关键点描述：[舌尖, 舌叶(前部), 舌面中部, 舌后部, 舌根]
const MOUTH_POSES = {
  rest:          { t:[[80,160],[104,154],[132,150],[162,150],[186,158]], lips:{open:5,  rx:13, cx:60} },
  closed:        { t:[[80,158],[104,152],[132,149],[162,150],[186,158]], lips:{open:0.6,rx:13, cx:60} },
  teethLip:      { t:[[80,160],[104,154],[132,150],[162,150],[186,158]], lips:{open:2,  rx:13, cx:60} },
  low:           { t:[[84,172],[108,176],[132,178],[160,176],[188,168]], lips:{open:16, rx:15, cx:60} },
  oPose:         { t:[[86,166],[108,158],[132,150],[162,136],[184,130]], lips:{open:8,  rx:11, cx:56} },
  backHigh:      { t:[[86,170],[108,164],[136,158],[168,126],[188,118]], lips:{open:7,  rx:11, cx:56} },
  halfSpread:    { t:[[84,162],[106,152],[132,144],[164,134],[188,138]], lips:{open:9,  rx:13, cx:59} },
  frontHigh:     { t:[[78,178],[98,132],[118,110],[150,136],[186,156]], lips:{open:4,  rx:15, cx:58} },
  frontHighRound:{ t:[[78,178],[98,132],[118,110],[150,136],[186,156]], lips:{open:5,  rx:8,  cx:52} },
  palatal:       { t:[[80,178],[98,128],[118,106],[150,134],[186,154]], lips:{open:4,  rx:14, cx:58} },
  tipUp:         { t:[[84,112],[98,132],[122,140],[158,148],[186,156]], lips:{open:6,  rx:13, cx:59} },
  tipBack:       { t:[[106,102],[120,124],[142,140],[168,150],[188,156]], lips:{open:5,  rx:12, cx:58} },
  flatFront:     { t:[[72,124],[94,130],[124,142],[162,152],[188,158]], lips:{open:5,  rx:13, cx:60} },
  curl:          { t:[[112,116],[124,126],[144,136],[168,148],[188,156]], lips:{open:8,  rx:13, cx:59} },
  rootUp:        { t:[[84,168],[108,162],[138,154],[170,124],[190,114]], lips:{open:6,  rx:13, cx:59} },
  nasalN:        { t:[[84,112],[98,132],[122,140],[158,148],[186,156]], lips:{open:6,  rx:13, cx:59} },
  nasalNG:       { t:[[86,168],[110,162],[140,154],[172,122],[190,114]], lips:{open:7,  rx:12, cx:58} }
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
  const NS = 'http://www.w3.org/2000/svg';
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
  // 舌头完整轮廓点：5 个可变关键点 + 固定底部轮廓
  function tonguePts(t){
    return [ t[0], t[1], t[2], t[3], t[4], [204,178], [198,198], [96,198], [76,186] ];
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
    return catmullClosed(pts.map(p => [ cx + (p[0] - cx) * 0.8, cy + (p[1] - cy) * 0.8 ]));
  }
  // 舌面高光（沿舌面顶部）
  function highlightD(t){
    return openCurve([t[0], t[1], t[2], t[3], t[4]].map(p => [ p[0] + 2, Math.min(188, p[1] + 9) ]));
  }
  // 舌中线（舌面与舌底之间）
  function grooveD(t){
    return openCurve([t[1], t[2], t[3], t[4]].map(p => [ p[0] + 3, Math.min(192, (p[1] + 192) / 2) ]));
  }
  // 舌面小点（舌乳头）
  function dotPositions(t){
    const top = [t[0], t[1], t[2], t[3], t[4]];
    const out = [];
    for (let i = 0; i < top.length - 1; i++) {
      out.push([ (top[i][0] + top[i + 1][0]) / 2 + 3, Math.min(192, (top[i][1] + top[i + 1][1]) / 2 + 13) ]);
    }
    out.push([ top[0][0] + 12, Math.min(190, top[0][1] + 12) ]);
    return out;
  }
  function lerpPose(pa, pb, k){
    return {
      t: pa.t.map((p, i) => [ lerp(p[0], pb.t[i][0], k), lerp(p[1], pb.t[i][1], k) ]),
      lips: {
        open: lerp(pa.lips.open, pb.lips.open, k),
        rx: lerp(pa.lips.rx, pb.lips.rx, k),
        cx: lerp(pa.lips.cx, pb.lips.cx, k)
      }
    };
  }

  const SVG_MARKUP =
    '<svg viewBox="0 0 320 240" role="img" aria-label="口腔剖面动画">' +
    '<defs>' +
    '  <marker id="arrOral" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">' +
    '    <path d="M 0 0 L 10 5 L 0 10 z" fill="#3AA6F5"/></marker>' +
    '  <marker id="arrNasal" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">' +
    '    <path d="M 0 0 L 10 5 L 0 10 z" fill="#2FBF9B"/></marker>' +
    '  <linearGradient id="tongueGrad" x1="0" y1="0" x2="0" y2="1">' +
    '    <stop offset="0" stop-color="#FFB6AE"/><stop offset="1" stop-color="#EE8A82"/>' +
    '  </linearGradient>' +
    '</defs>' +
    // 头部侧面轮廓
    '<ellipse cx="168" cy="122" rx="112" ry="96" fill="#FFEBD9" stroke="#EBC3A6" stroke-width="3"/>' +
    '<path d="M 66 58 Q 38 76 50 90 Q 58 96 70 90" fill="#FFEBD9" stroke="#EBC3A6" stroke-width="3" stroke-linecap="round"/>' +
    // 鼻腔区域
    '<ellipse cx="142" cy="62" rx="56" ry="22" fill="#E6F5FF"/>' +
    '<text x="118" y="55" font-size="11" fill="#7FA8C9" font-family="PingFang SC, sans-serif">鼻腔</text>' +
    // 上颚（硬腭 + 软腭）
    '<path d="M 68 112 Q 120 88 178 100 Q 204 108 214 136" fill="none" stroke="#E7B79A" stroke-width="8" stroke-linecap="round"/>' +
    '<text x="14" y="118" font-size="11" fill="#D97B73" font-family="PingFang SC, sans-serif">嘴唇</text>' +
    '<text x="180" y="88" font-size="11" fill="#C99A7E" font-family="PingFang SC, sans-serif">上颚</text>' +
    // 舌头（渐变填充 + 内层肌肉轮廓 + 舌面高光 + 舌中线 + 舌乳头小点）
    '<path id="maTongue" fill="url(#tongueGrad)" stroke="#DE6C65" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path id="maTongueInner" fill="none" stroke="#FFD4CE" stroke-width="2.5" opacity=".85"/>' +
    '<path id="maTongueHi" fill="none" stroke="#FFE9E6" stroke-width="4.5" stroke-linecap="round" opacity=".9"/>' +
    '<path id="maTongueGroove" fill="none" stroke="#D96A63" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="4 6" opacity=".55"/>' +
    '<g id="maDots" fill="#FFDAD4"><circle r="1.9"/><circle r="1.9"/><circle r="1.9"/><circle r="1.9"/><circle r="1.9"/></g>' +
    '<text x="128" y="186" font-size="11" fill="#A94A43" font-family="PingFang SC, sans-serif">舌头</text>' +
    // 牙齿
    '<rect x="66" y="106" width="16" height="15" rx="3" fill="#fff" stroke="#E6D3C2" stroke-width="2"/>' +
    '<rect x="69" y="145" width="15" height="13" rx="3" fill="#fff" stroke="#E6D3C2" stroke-width="2"/>' +
    // 口腔内部与上下嘴唇
    '<ellipse id="maMouth" fill="#7C3340"/>' +
    '<ellipse id="maLipUp" fill="#F58E8E" stroke="#DE6C6C" stroke-width="2"/>' +
    '<ellipse id="maLipDown" fill="#F58E8E" stroke="#DE6C6C" stroke-width="2"/>' +
    // 声带振动光点
    '<circle id="maVoice" cx="232" cy="160" r="5" fill="#FFB020"/>' +
    // 气流箭头
    '<path id="maOral" class="air-arrow" d="M 214 166 Q 150 156 96 140 Q 76 134 54 133 L 18 133" fill="none" stroke="#3AA6F5" stroke-width="4" stroke-dasharray="7 8" stroke-linecap="round" marker-end="url(#arrOral)"/>' +
    '<path id="maNasal" class="air-arrow" d="M 218 170 Q 228 122 208 92 Q 168 62 108 68 Q 70 74 42 88 L 18 90" fill="none" stroke="#2FBF9B" stroke-width="4" stroke-dasharray="7 8" stroke-linecap="round" marker-end="url(#arrNasal)"/>' +
    '</svg>';

  // container: 放 SVG 的 div; phaseEl: 显示当前动作说明; chipsEl: 气流/声带状态
  window.initMouthAnim = function(container, phaseEl, chipsEl){
    container.innerHTML = SVG_MARKUP;
    const svg = container.querySelector('svg');
    const refs = {
      tongue: svg.querySelector('#maTongue'),
      inner: svg.querySelector('#maTongueInner'),
      hi: svg.querySelector('#maTongueHi'),
      groove: svg.querySelector('#maTongueGroove'),
      dots: Array.from(svg.querySelectorAll('#maDots circle')),
      mouth: svg.querySelector('#maMouth'),
      lipUp: svg.querySelector('#maLipUp'),
      lipDown: svg.querySelector('#maLipDown'),
      oral: svg.querySelector('#maOral'),
      nasal: svg.querySelector('#maNasal'),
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
      refs.groove.setAttribute('d', grooveD(pose.t));
      const dp = dotPositions(pose.t);
      refs.dots.forEach((c, i) => {
        if (dp[i]) {
          c.setAttribute('cx', dp[i][0].toFixed(1));
          c.setAttribute('cy', dp[i][1].toFixed(1));
        }
      });
      const l = pose.lips;
      const cy = 132;
      const open = Math.max(0.6, l.open);
      refs.mouth.setAttribute('cx', l.cx);
      refs.mouth.setAttribute('cy', cy);
      refs.mouth.setAttribute('rx', l.rx);
      refs.mouth.setAttribute('ry', open + 1);
      // 上唇 / 下唇：两片圆润的嘴唇贴着嘴洞口上下
      refs.lipUp.setAttribute('cx', l.cx - 1);
      refs.lipUp.setAttribute('cy', cy - open - 6);
      refs.lipUp.setAttribute('rx', l.rx + 6);
      refs.lipUp.setAttribute('ry', 7.5);
      refs.lipDown.setAttribute('cx', l.cx - 1);
      refs.lipDown.setAttribute('cy', cy + open + 6.5);
      refs.lipDown.setAttribute('rx', l.rx + 6);
      refs.lipDown.setAttribute('ry', 8.5);
      const air = f.air || 'oral';
      refs.oral.style.opacity = air === 'oral' ? 1 : 0;
      refs.nasal.style.opacity = air === 'nasal' ? 1 : 0;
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
