// 全拼音发音与口腔动作数据
// group: 声母 / 单韵母 / 复韵母 / 特殊韵母 / 前鼻韵母 / 后鼻韵母 / 整体认读音节
const ARTIC_GROUPS = ['声母', '单韵母', '复韵母', '特殊韵母', '前鼻韵母', '后鼻韵母', '整体认读音节'];

const ARTIC = [
  // ================= 声母（23） =================
  {
    id:'b', group:'声母', place:'双唇音', readLabel:'呼读音', read:'波 bō', audio:'init-b',
    example:'爸爸 bàba、八 bā',
    lips:'双唇先紧闭憋住气，然后突然张开。',
    tongue:'舌头自然平放在口腔底部，不动。',
    air:'一股较弱的气流冲出来；声带不振动。',
    tip:'把小纸片放在嘴前：读 b 时纸片几乎不动，读 p 时纸片会被吹起来。'
  },
  {
    id:'p', group:'声母', place:'双唇音', readLabel:'呼读音', read:'坡 pō', audio:'init-p',
    example:'泡泡 pàopao、爬 pá',
    lips:'双唇紧闭，然后突然弹开，比 b 更有力。',
    tongue:'平放不动。',
    air:'一股很强的气流喷出；声带不振动。',
    tip:'纸片测试：p 的气流明显比 b 强，纸片会被吹动。'
  },
  {
    id:'m', group:'声母', place:'双唇音', readLabel:'呼读音', read:'摸 mō', audio:'init-m',
    example:'妈妈 māma、木 mù',
    lips:'双唇一直紧闭，不突然张开。',
    tongue:'平放不动。',
    air:'气流从鼻腔出来，声带振动，鼻腔里有嗡嗡的感觉。',
    tip:'捏住鼻子就读不出 m；用手摸喉咙能感觉到振动。'
  },
  {
    id:'f', group:'声母', place:'唇齿音', readLabel:'呼读音', read:'佛 fó', audio:'init-f',
    example:'飞机 fēijī、扶 fú',
    lips:'上排牙齿轻轻咬住下嘴唇。',
    tongue:'平放不动。',
    air:'气流从上牙和下唇之间的缝隙摩擦挤出；声带不振动。',
    tip:'像轻轻吹气一样，让气从唇齿缝里挤出去。'
  },
  {
    id:'d', group:'声母', place:'舌尖中音', readLabel:'呼读音', read:'得 dé', audio:'init-d',
    example:'弟弟 dìdi、大 dà',
    lips:'嘴巴自然张开，不用力。',
    tongue:'舌尖抵住上齿龈（上牙后面的牙床），憋住气后突然松开。',
    air:'较弱的气流突然冲出；声带不振动。',
    tip:'舌尖要碰到上牙床，力量在舌尖。'
  },
  {
    id:'t', group:'声母', place:'舌尖中音', readLabel:'呼读音', read:'特 tè', audio:'init-t',
    example:'兔子 tùzi、天 tiān',
    lips:'自然张开。',
    tongue:'舌尖抵住上齿龈，然后突然松开。',
    air:'很强的气流冲出来；声带不振动。',
    tip:'纸片测试：t 的气流比 d 强，能吹动纸片。'
  },
  {
    id:'n', group:'声母', place:'舌尖中音', readLabel:'呼读音', read:'讷 nè', audio:'init-n',
    example:'牛奶 niúnǎi、你 nǐ',
    lips:'嘴巴自然张开。',
    tongue:'舌尖抵住上齿龈，挡住从口腔出来的气流。',
    air:'气流全部从鼻腔出来，声带振动。',
    tip:'捏住鼻子读不出 n，说明气走的是鼻子。'
  },
  {
    id:'l', group:'声母', place:'舌尖中音', readLabel:'呼读音', read:'勒 lè', audio:'init-l',
    example:'老师 lǎoshī、梨 lí',
    lips:'嘴巴自然张开。',
    tongue:'舌尖抵住上齿龈，舌头两边留出空隙。',
    air:'气流从舌头两边流出来，声带振动。',
    tip:'捏住鼻子仍然能读出 l，说明气走的是口腔。'
  },
  {
    id:'g', group:'声母', place:'舌根音', readLabel:'呼读音', read:'哥 gē', audio:'init-g',
    example:'哥哥 gēge、狗 gǒu',
    lips:'嘴巴自然张开。',
    tongue:'舌根抬起抵住软腭（口腔后上方），憋住气后突然松开。',
    air:'较弱的气流冲出；声带不振动。',
    tip:'舌尖放松别翘，力量在舌头的后半部分。'
  },
  {
    id:'k', group:'声母', place:'舌根音', readLabel:'呼读音', read:'科 kē', audio:'init-k',
    example:'口渴 kǒukě、看 kàn',
    lips:'自然张开。',
    tongue:'舌根抬起抵住软腭，然后突然松开。',
    air:'很强的气流冲出；声带不振动。',
    tip:'纸片测试：k 的气流比 g 强。'
  },
  {
    id:'h', group:'声母', place:'舌根音', readLabel:'呼读音', read:'喝 hē', audio:'init-h',
    example:'喝水 hēshuǐ、好 hǎo',
    lips:'自然张开。',
    tongue:'舌根抬起靠近软腭，但不要贴住，留一条小缝。',
    air:'气流从窄缝摩擦挤出；声带不振动。',
    tip:'对着玻璃哈气发出“哈——”的声音，就是 h 的气流。'
  },
  {
    id:'j', group:'声母', place:'舌面音', readLabel:'呼读音', read:'鸡 jī', audio:'init-j',
    example:'小鸡 xiǎojī、家 jiā',
    lips:'嘴角微微向两边展开，嘴巴微张。',
    tongue:'舌尖向下抵住下齿背，舌面前部抬起贴住硬腭前部，然后稍松开留窄缝。',
    air:'较弱的气流从窄缝挤出，带一点摩擦；声带不振动。',
    tip:'嘴角像微笑一样拉一点，舌尖放在下牙背后。'
  },
  {
    id:'q', group:'声母', place:'舌面音', readLabel:'呼读音', read:'七 qī', audio:'init-q',
    example:'气球 qìqiú、七 qī',
    lips:'嘴角微展，嘴巴微张。',
    tongue:'舌位和 j 一样：舌尖抵下齿背，舌面前部抬起贴住硬腭前部后松开。',
    air:'很强的气流从窄缝冲出；声带不振动。',
    tip:'q 是 j 的“加力气”版，纸片测试能看出明显不同。'
  },
  {
    id:'x', group:'声母', place:'舌面音', readLabel:'呼读音', read:'希 xī', audio:'init-x',
    example:'西瓜 xīguā、洗 xǐ',
    lips:'嘴角向两边展开，像微笑。',
    tongue:'舌尖抵住下齿背，舌面前部抬起靠近硬腭前部，留窄缝。',
    air:'气流从窄缝摩擦挤出；声带不振动。',
    tip:'保持微笑的嘴型，让气流从舌头前部上方擦过。'
  },
  {
    id:'zh', group:'声母', place:'舌尖后音', readLabel:'呼读音', read:'知 zhī', audio:'init-zh',
    example:'蜘蛛 zhīzhū、纸 zhǐ',
    lips:'嘴唇微微收圆。',
    tongue:'舌尖向上翘起，抵住硬腭前部（上牙床再往后一点），然后放松留窄缝。',
    air:'较弱的气流从窄缝挤出；声带不振动。',
    tip:'对着镜子看：舌尖要翘起来，像小勺子。'
  },
  {
    id:'ch', group:'声母', place:'舌尖后音', readLabel:'呼读音', read:'吃 chī', audio:'init-ch',
    example:'尺子 chǐzi、车 chē',
    lips:'嘴唇微微收圆。',
    tongue:'舌尖翘起抵住硬腭前部后放松留缝，舌位同 zh。',
    air:'很强的气流冲出；声带不振动。',
    tip:'纸片测试：ch 的气流比 zh 强很多。'
  },
  {
    id:'sh', group:'声母', place:'舌尖后音', readLabel:'呼读音', read:'诗 shī', audio:'init-sh',
    example:'狮子 shīzi、书 shū',
    lips:'嘴唇微微收圆。',
    tongue:'舌尖翘起，靠近硬腭前部，留窄缝。',
    air:'气流从窄缝摩擦挤出；声带不振动。',
    tip:'“嘘——”让教室安静的声音，就是 sh。'
  },
  {
    id:'r', group:'声母', place:'舌尖后音', readLabel:'呼读音', read:'日 rì', audio:'init-r',
    example:'日出 rìchū、热 rè',
    lips:'嘴唇微微收圆。',
    tongue:'舌尖翘起，靠近硬腭前部，留窄缝，舌位同 sh。',
    air:'气流从窄缝挤出摩擦，声带振动。',
    tip:'嘴型和 sh 一样，只要让喉咙振动起来就是 r。'
  },
  {
    id:'z', group:'声母', place:'舌尖前音', readLabel:'呼读音', read:'资 zī', audio:'init-z',
    example:'写字 xiězì、早 zǎo',
    lips:'嘴唇自然放松，不圆唇。',
    tongue:'舌尖平伸，抵住上齿背（上门牙背面），然后稍微松开留窄缝。',
    air:'较弱的气流从窄缝挤出；声带不振动。',
    tip:'舌尖平平的，不要翘起来。'
  },
  {
    id:'c', group:'声母', place:'舌尖前音', readLabel:'呼读音', read:'雌 cí', audio:'init-c',
    example:'刺猬 cìwei、草 cǎo',
    lips:'自然放松。',
    tongue:'舌尖平伸抵住上齿背，然后松开留窄缝，舌位同 z。',
    air:'很强的气流冲出；声带不振动。',
    tip:'纸片测试：c 的气流比 z 强。'
  },
  {
    id:'s', group:'声母', place:'舌尖前音', readLabel:'呼读音', read:'思 sī', audio:'init-s',
    example:'丝瓜 sīguā、四 sì',
    lips:'自然放松。',
    tongue:'舌尖平伸，靠近上齿背，留一条窄缝。',
    air:'气流从窄缝摩擦挤出；声带不振动。',
    tip:'像漏气发出“嘶——”的声音。'
  },
  {
    id:'y', group:'声母', place:'半元音（近 i）', readLabel:'呼读音', read:'衣 yī', audio:'init-y',
    example:'鸭子 yāzi、一 yī',
    lips:'嘴角向两边展开，嘴巴微张，牙齿对齐（口型像 i）。',
    tongue:'舌面前部抬起靠近硬腭，舌尖抵下齿背。',
    air:'气流轻轻从口腔流出，声带振动。',
    tip:'y 的发音和 i 几乎一样，读得更轻更短；和 ü 相拼时 ü 去掉两点写成 yu。'
  },
  {
    id:'w', group:'声母', place:'半元音（近 u）', readLabel:'呼读音', read:'乌 wū', audio:'init-w',
    example:'乌鸦 wūyā、五 wǔ',
    lips:'双唇收圆并向前突出（口型像 u）。',
    tongue:'舌根抬起靠近软腭。',
    air:'气流轻轻流出，声带振动。',
    tip:'w 的发音和 u 几乎一样，读得更轻更短。'
  },

  // ================= 单韵母（6） =================
  {
    id:'a', group:'单韵母', place:'舌面低元音', readLabel:'范读', read:'啊 ā', audio:'fin-a',
    example:'阿姨 āyí、大 dà',
    lips:'嘴巴张大，上下唇自然放松，不圆唇。',
    tongue:'舌面中部放平放低，舌尖抵住下齿背。',
    air:'气流从口腔自然流出，声带振动，声音响亮。',
    tip:'张大嘴巴，像医生看嗓子时发的“啊——”。'
  },
  {
    id:'o', group:'单韵母', place:'舌面后半高圆唇元音', readLabel:'范读', read:'噢 ō', audio:'fin-o',
    example:'婆婆 pópo、我 wǒ',
    lips:'嘴巴半张，双唇收拢成圆形。',
    tongue:'舌头往后缩，舌面后部抬起，半高位置。',
    air:'气流从口腔流出，声带振动。',
    tip:'嘴唇一直圆圆的不动，不是“欧 ou”那样滑动。'
  },
  {
    id:'e', group:'单韵母', place:'舌面后半高不圆唇元音', readLabel:'范读', read:'鹅 é', audio:'fin-e',
    example:'鹅 é、哥哥 gēge',
    lips:'嘴巴半张，嘴角向两边展开，不圆唇。',
    tongue:'舌头后缩，舌根微微抬起；舌尖停在下齿背后。',
    air:'气流从口腔流出，声带振动。',
    tip:'和 o 的舌位一样，只要把圆唇变成扁唇就是 e。'
  },
  {
    id:'i', group:'单韵母', place:'舌面前高不圆唇元音', readLabel:'范读', read:'衣 yī', audio:'fin-i',
    example:'衣服 yīfu、你 nǐ',
    lips:'嘴巴微张成扁平，嘴角向两边展开，上下牙齿相对。',
    tongue:'舌尖抵住下齿背，舌面前部高高抬起靠近硬腭。',
    air:'气流从舌面和硬腭之间的窄缝流出，声带振动。',
    tip:'像微笑一样把嘴角拉开，舌头前部抬起来。'
  },
  {
    id:'u', group:'单韵母', place:'舌面后高圆唇元音', readLabel:'范读', read:'乌 wū', audio:'fin-u',
    example:'乌鸦 wūyā、书 shū',
    lips:'双唇收拢成小圆孔，向前突出。',
    tongue:'舌头后缩，舌面后部抬高靠近软腭，舌尖在下齿背后。',
    air:'气流从圆唇中流出，声带振动。',
    tip:'双唇撮圆像要吹气，舌头往后退。'
  },
  {
    id:'ü', group:'单韵母', place:'舌面前高圆唇元音', readLabel:'范读', read:'迂 yū', audio:'fin-v',
    example:'鱼 yú、绿 lǜ',
    lips:'双唇撮成小圆孔，像吹口哨。',
    tongue:'舌尖抵下齿背，舌面前部高高抬起——舌头的位置和 i 一样。',
    air:'气流从撮圆的双唇流出，声带振动。',
    tip:'舌位像 i，唇形像 u：先发 i，舌头不动，只把嘴唇撮圆就是 ü。'
  },

  // ================= 复韵母（8） =================
  {
    id:'ai', group:'复韵母', place:'前响复韵母', readLabel:'范读', read:'哀 āi', audio:'fin-ai',
    example:'白菜 báicài、爱 ài',
    lips:'先张大嘴（a），再嘴角向两边展开（i），口型由大变小。',
    tongue:'先放低舌面发 a，再迅速把舌面前部抬高滑向 i。',
    air:'a 读得响亮，i 读得轻短；气流不断，声带振动。',
    tip:'一口气连着滑过去，中间不要断开。'
  },
  {
    id:'ei', group:'复韵母', place:'前响复韵母', readLabel:'范读', read:'诶 ēi', audio:'fin-ei',
    example:'妹妹 mèimei、杯 bēi',
    lips:'先半张嘴、嘴角微展（e），再进一步展开变扁（i）。',
    tongue:'先舌根微抬发 e，舌尖抵下齿，舌面前部抬起滑向 i。',
    air:'e 响亮，i 轻短；声带振动。',
    tip:'先读 e，再轻轻收成 i。'
  },
  {
    id:'ui', group:'复韵母', place:'中响复韵母（uei 的省写）', readLabel:'范读', read:'威 wēi', audio:'fin-ui',
    example:'水 shuǐ、腿 tuǐ',
    lips:'双唇先撮圆（u），接着半张（e），最后嘴角展开（i）。',
    tongue:'舌根抬起发 u，接着发轻短的 e，最后舌面前部抬高滑向 i。',
    air:'中间的 e 又轻又短，u 和 i 更清楚；声带振动。',
    tip:'ui 就是 u + ei 的缩写，口型“圆 → 半开 → 扁”三步走。'
  },
  {
    id:'ao', group:'复韵母', place:'前响复韵母', readLabel:'范读', read:'凹 āo', audio:'fin-ao',
    example:'小猫 xiǎomāo、好 hǎo',
    lips:'先张大嘴（a），再把双唇收圆（o），口型由大变小圆。',
    tongue:'先放低舌面发 a，再舌根后缩抬起滑向 o。',
    air:'a 响亮，o 轻短；声带振动。',
    tip:'“啊—喔”连起来，a 重 o 轻。'
  },
  {
    id:'ou', group:'复韵母', place:'前响复韵母', readLabel:'范读', read:'欧 ōu', audio:'fin-ou',
    example:'海鸥、手 shǒu',
    lips:'双唇先收圆（o），再收得更小更圆（u）。',
    tongue:'舌根后缩抬起发 o，再更向后抬起滑向 u。',
    air:'o 响亮，u 轻短；声带振动。',
    tip:'嘴唇一直圆圆的，从大圆变成小圆。'
  },
  {
    id:'iu', group:'复韵母', place:'中响复韵母（iou 的省写）', readLabel:'范读', read:'优 yōu', audio:'fin-iu',
    example:'牛 niú、六 liù',
    lips:'嘴角先展开（i），再撮圆（o、u），嘴型由扁变圆。',
    tongue:'舌面前部抬起发 i，接着发响亮的 ou，最后舌根抬起收 u。',
    air:'i 轻短，o 响亮，u 收尾；声带振动。',
    tip:'iu 就是 i + ou 的缩写，口型“扁 → 圆 → 更圆”。'
  },
  {
    id:'ie', group:'复韵母', place:'后响复韵母', readLabel:'范读', read:'耶 yē', audio:'fin-ie',
    example:'树叶 shùyè、写 xiě',
    lips:'先嘴角展开（i），再半张嘴（e），口型由扁变半开。',
    tongue:'舌面前部先抬高发 i，迅速滑向舌根微抬的 e。',
    air:'i 轻短，e 响亮；声带振动。',
    tip:'前面的 i 要读得又快又短。'
  },
  {
    id:'üe', group:'复韵母', place:'后响复韵母', readLabel:'范读', read:'约 yuē', audio:'fin-ve',
    example:'月亮 yuèliang、雪 xuě',
    lips:'先撮圆唇（ü），再展开嘴唇半张（e）。',
    tongue:'舌面前部先抬高发 ü，迅速滑向 e。',
    air:'ü 轻短，e 响亮；声带振动。',
    tip:'口型“撮圆 → 展开”，开头嘴唇是圆的。'
  },

  // ================= 特殊韵母（1） =================
  {
    id:'er', group:'特殊韵母', place:'卷舌韵母', readLabel:'范读', read:'儿 ér', audio:'fin-er',
    example:'耳朵 ěrduo、二 èr',
    lips:'嘴巴半张，嘴唇不圆。',
    tongue:'发 e 的同时，舌尖向上卷起（卷舌），悬在口腔中间。',
    air:'气流从口腔流出，声带振动；er 不与声母相拼，自己就能成音节。',
    tip:'一边读 e，一边把舌尖往后上方卷，像舌头打了个小卷。'
  },

  // ================= 前鼻韵母（5） =================
  {
    id:'an', group:'前鼻韵母', place:'前鼻音 -n', readLabel:'范读', read:'安 ān', audio:'fin-an',
    example:'蓝天 lántiān、山 shān',
    lips:'先张大嘴（a），收尾时嘴巴变小、略扁。',
    tongue:'先放低舌面发 a，再舌尖快速抬起抵住上齿龈。',
    air:'最后气流从鼻腔出来（-n 尾）；声带振动。',
    tip:'收尾时舌尖一定要顶到上牙床，声音短而闷。'
  },
  {
    id:'en', group:'前鼻韵母', place:'前鼻音 -n', readLabel:'范读', read:'恩 ēn', audio:'fin-en',
    example:'门 mén、盆 pén',
    lips:'先半张嘴，收尾时嘴巴收小、微扁。',
    tongue:'先舌根微抬发 e，再舌尖抬起抵住上齿龈。',
    air:'收尾气流从鼻腔出；声带振动。',
    tip:'读完舌尖顶住上牙床不放开。'
  },
  {
    id:'in', group:'前鼻韵母', place:'前鼻音 -n', readLabel:'范读', read:'因 yīn', audio:'fin-in',
    example:'心 xīn、林 lín',
    lips:'嘴角展开、牙齿对齐，口型较小。',
    tongue:'先舌面前部抬高发 i，再舌尖抵住上齿龈。',
    air:'收尾气流从鼻腔出；声带振动。',
    tip:'整个音嘴巴都扁扁的，最后舌尖顶上牙床。'
  },
  {
    id:'un', group:'前鼻韵母', place:'前鼻音 -n（uen 的省写）', readLabel:'范读', read:'温 wēn', audio:'fin-un',
    example:'春 chūn、轮 lún',
    lips:'双唇先撮圆（u），再半张（e），收尾时嘴巴变小。',
    tongue:'舌根先抬起发 u，接着轻短发 e，最后舌尖抵住上齿龈。',
    air:'中间 e 轻短，收尾气流从鼻腔出；声带振动。',
    tip:'un 就是 u + en 的缩写，口型“圆 → 半开 → 扁”。'
  },
  {
    id:'ün', group:'前鼻韵母', place:'前鼻音 -n', readLabel:'范读', read:'晕 yūn', audio:'fin-vn',
    example:'云 yún、群 qún',
    lips:'双唇先撮成小圆孔（ü），收尾时仍保持撮圆但变小。',
    tongue:'舌面前部先抬高发 ü，再舌尖抬起抵住上齿龈。',
    air:'收尾气流从鼻腔出；声带振动。',
    tip:'舌头位置像 in，但嘴唇一直是撮圆的。'
  },

  // ================= 后鼻韵母（4） =================
  {
    id:'ang', group:'后鼻韵母', place:'后鼻音 -ng', readLabel:'范读', read:'昂 áng', audio:'fin-ang',
    example:'狼 láng、方 fāng',
    lips:'嘴巴张大（a），收尾时仍然张开较大，不闭口。',
    tongue:'先放低舌面发 a，再舌根迅速抬起抵住软腭。',
    air:'收尾气流从鼻腔出来（-ng 尾）；声带振动。',
    tip:'收尾时嘴巴不闭，舌根往后上方抬起，声音拖长一点。'
  },
  {
    id:'eng', group:'后鼻韵母', place:'后鼻音 -ng', readLabel:'例读', read:'灯 dēng 的韵母', audio:'fin-eng',
    note:'eng 没有零声母字，这里听“灯 dēng”里的韵母部分。',
    example:'灯 dēng、生 shēng',
    lips:'先半张嘴（e），收尾时嘴巴保持半张。',
    tongue:'舌根先微抬发 e，再向后抬起抵住软腭。',
    air:'收尾气流从鼻腔出；声带振动。',
    tip:'舌尖不要往前顶，力量在舌根，嘴巴不走扁。'
  },
  {
    id:'ing', group:'后鼻韵母', place:'后鼻音 -ng', readLabel:'范读', read:'英 yīng', audio:'fin-ing',
    example:'星星 xīngxing、明 míng',
    lips:'嘴角展开、牙齿对齐（i），收尾时嘴巴仍较扁但不闭紧。',
    tongue:'舌面前部先抬高发 i，再舌根抬起抵住软腭。',
    air:'收尾气流从鼻腔出；声带振动。',
    tip:'前面扁扁的 i，后面舌根往后抬，不要用舌尖收尾。'
  },
  {
    id:'ong', group:'后鼻韵母', place:'后鼻音 -ng', readLabel:'例读', read:'东 dōng 的韵母', audio:'fin-ong',
    note:'ong 没有零声母字，这里听“东 dōng”里的韵母部分。',
    example:'红 hóng、龙 lóng',
    lips:'双唇先收圆（o），收尾时仍保持圆形。',
    tongue:'舌根后缩抬起发 o，再抬起抵住软腭。',
    air:'收尾气流从鼻腔出；声带振动。',
    tip:'嘴唇一直圆圆的，舌根后抬收尾；注意 ong 不像 eng 那样展开嘴唇。'
  },

  // ================= 整体认读音节（16） =================
  {
    id:'zhi', group:'整体认读音节', place:'舌尖后 · 翘舌', readLabel:'整体认读', read:'知 zhī', audio:'zt-zhi',
    example:'蜘蛛 zhīzhū、纸 zhǐ',
    lips:'嘴唇微微收圆。',
    tongue:'舌尖翘起抵住硬腭前部，留窄缝；这里的 i 舌头是翘着的，不是“衣”。',
    air:'整体认读，不用拼；声带振动，气流从窄缝挤出。',
    tip:'zhi 直接读“知”，不要拆成 z-h-i 三个音。'
  },
  {
    id:'chi', group:'整体认读音节', place:'舌尖后 · 翘舌', readLabel:'整体认读', read:'吃 chī', audio:'zt-chi',
    example:'尺子 chǐzi、吃 chī',
    lips:'嘴唇微微收圆。',
    tongue:'舌尖翘起抵住硬腭前部后留窄缝，舌位同 zh。',
    air:'整体认读，不用拼；很强的气流从窄缝冲出。',
    tip:'chī 是加足气流的“知”的翘舌位置。'
  },
  {
    id:'shi', group:'整体认读音节', place:'舌尖后 · 翘舌', readLabel:'整体认读', read:'狮 shī', audio:'zt-shi',
    example:'狮子 shīzi、十 shí',
    lips:'嘴唇微微收圆。',
    tongue:'舌尖翘起靠近硬腭前部，留窄缝。',
    air:'整体认读，不用拼；气流摩擦挤出，声带振动。',
    tip:'直接读“狮”，舌尖一直翘着。'
  },
  {
    id:'ri', group:'整体认读音节', place:'舌尖后 · 翘舌', readLabel:'整体认读', read:'日 rì', audio:'zt-ri',
    example:'日出 rìchū、热 rè',
    lips:'嘴唇微微收圆。',
    tongue:'舌尖翘起靠近硬腭前部，留窄缝，舌位同 sh。',
    air:'整体认读，不用拼；气流摩擦挤出，声带振动。',
    tip:'舌位和 sh 一样，加上喉咙振动就是 ri。'
  },
  {
    id:'zi', group:'整体认读音节', place:'舌尖前 · 平舌', readLabel:'整体认读', read:'资 zī', audio:'zt-zi',
    example:'写字 xiězì、字 zì',
    lips:'嘴唇自然放松，不圆唇。',
    tongue:'舌尖平伸抵住上齿背，留窄缝；这里的 i 舌尖是平的，不是“衣”。',
    air:'整体认读，不用拼；气流从窄缝挤出，声带振动。',
    tip:'zi 直接读“资”，不要拆成 z-i 来拼。'
  },
  {
    id:'ci', group:'整体认读音节', place:'舌尖前 · 平舌', readLabel:'整体认读', read:'词 cí', audio:'zt-ci',
    example:'刺猬 cìwei、词 cí',
    lips:'自然放松。',
    tongue:'舌尖平伸抵住上齿背后留窄缝，舌位同 z。',
    air:'整体认读，不用拼；气流较强，声带振动。',
    tip:'cī 的气流比 zi 强，但舌头一样是平的。'
  },
  {
    id:'si', group:'整体认读音节', place:'舌尖前 · 平舌', readLabel:'整体认读', read:'思 sī', audio:'zt-si',
    example:'丝瓜 sīguā、四 sì',
    lips:'自然放松。',
    tongue:'舌尖平伸靠近上齿背，留窄缝。',
    air:'整体认读，不用拼；气流摩擦挤出，声带振动。',
    tip:'直接读“思”，舌尖平平的。'
  },
  {
    id:'yi', group:'整体认读音节', place:'零声母 · 近 i', readLabel:'整体认读', read:'衣 yī', audio:'zt-yi',
    example:'衣服 yīfu、一 yī',
    lips:'嘴角展开，嘴巴微张，牙齿对齐（口型同 i）。',
    tongue:'舌尖抵下齿背，舌面前部抬起靠近硬腭。',
    air:'整体认读，不用拼；气流轻轻流出，声带振动。',
    tip:'yi 就是 i 前面加上 y，读音还是“衣”。'
  },
  {
    id:'wu', group:'整体认读音节', place:'零声母 · 近 u', readLabel:'整体认读', read:'乌 wū', audio:'zt-wu',
    example:'乌鸦 wūyā、五 wǔ',
    lips:'双唇收圆并向前突出（口型同 u）。',
    tongue:'舌头后缩，舌面后部抬高靠近软腭。',
    air:'整体认读，不用拼；气流轻轻流出，声带振动。',
    tip:'wu 就是 u 前面加上 w，读音还是“乌”。'
  },
  {
    id:'yu', group:'整体认读音节', place:'零声母 · 近 ü', readLabel:'整体认读', read:'迂 yū', audio:'zt-yu',
    example:'鱼 yú、雨 yǔ',
    lips:'双唇撮成小圆孔，像吹口哨（口型同 ü）。',
    tongue:'舌尖抵下齿背，舌面前部高高抬起靠近硬腭。',
    air:'整体认读，不用拼；气流从撮圆的双唇流出，声带振动。',
    tip:'yu 里的 u 其实是 ü，去掉了两点，但仍然读“迂”。'
  },
  {
    id:'ye', group:'整体认读音节', place:'零声母 · 近 ie', readLabel:'整体认读', read:'耶 yē', audio:'zt-ye',
    example:'树叶 shùyè、爷爷 yéye',
    lips:'先嘴角展开（i），再半张嘴（e）。',
    tongue:'舌面前部先抬高发 i，迅速滑向舌根微抬的 e。',
    air:'整体认读，不用拼；i 轻短，e 响亮，声带振动。',
    tip:'ye 读“耶”，口型和 ie 一样。'
  },
  {
    id:'yue', group:'整体认读音节', place:'零声母 · 近 üe', readLabel:'整体认读', read:'约 yuē', audio:'zt-yue',
    example:'月亮 yuèliang、雪 xuě',
    lips:'先撮圆唇（ü），再展开嘴唇半张（e）。',
    tongue:'舌面前部先抬高发 ü，迅速滑向 e。',
    air:'整体认读，不用拼；ü 轻短，e 响亮，声带振动。',
    tip:'yue 读“约”，开头嘴唇是撮圆的。'
  },
  {
    id:'yuan', group:'整体认读音节', place:'零声母 · 近 üan', readLabel:'整体认读', read:'圆 yuán', audio:'zt-yuan',
    example:'公园 gōngyuán、圆 yuán',
    lips:'先撮圆唇（ü），再张大嘴滑向 an，收尾时嘴巴变小。',
    tongue:'舌面前部先抬高发 ü，滑向 a 后舌尖迅速抵住上齿龈收 -n。',
    air:'整体认读，不用拼；收尾气流从鼻腔出，声带振动。',
    tip:'口型“撮圆 → 张大 → 收小”，最后舌尖顶上牙床。'
  },
  {
    id:'yin', group:'整体认读音节', place:'零声母 · 近 in', readLabel:'整体认读', read:'音 yīn', audio:'zt-yin',
    example:'音乐 yīnyuè、银 yín',
    lips:'嘴角展开、牙齿对齐，口型较小。',
    tongue:'舌面前部先抬高发 i，再舌尖抵住上齿龈。',
    air:'整体认读，不用拼；收尾气流从鼻腔出，声带振动。',
    tip:'yin 读“音”，最后舌尖顶到上牙床。'
  },
  {
    id:'yun', group:'整体认读音节', place:'零声母 · 近 ün', readLabel:'整体认读', read:'云 yún', audio:'zt-yun',
    example:'白云 báiyún、云 yún',
    lips:'双唇先撮成小圆孔（ü），收尾时仍保持撮圆但变小。',
    tongue:'舌面前部先抬高发 ü，再舌尖抬起抵住上齿龈。',
    air:'整体认读，不用拼；收尾气流从鼻腔出，声带振动。',
    tip:'yun 读“云”，嘴唇一直是撮圆的。'
  },
  {
    id:'ying', group:'整体认读音节', place:'零声母 · 近 ing', readLabel:'整体认读', read:'英 yīng', audio:'zt-ying',
    example:'英雄 yīngxióng、影 yǐng',
    lips:'嘴角展开、牙齿对齐（i），收尾时嘴巴仍较扁。',
    tongue:'舌面前部先抬高发 i，再舌根抬起抵住软腭。',
    air:'整体认读，不用拼；收尾气流从鼻腔出，声带振动。',
    tip:'ying 读“英”，最后舌根往后抬，不要用舌尖收尾。'
  }
];

if (typeof window !== 'undefined') { window.ARTIC = ARTIC; window.ARTIC_GROUPS = ARTIC_GROUPS; }
