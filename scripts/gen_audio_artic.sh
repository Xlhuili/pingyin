#!/bin/zsh
# Generate pronunciation audio for the articulation module (initials, finals, whole-syllable items).
set -e
cd "$(dirname "$0")/.."
mkdir -p audio
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT

WORDS=(
  # 声母 (呼读音)
  "init-b:波" "init-p:坡" "init-m:摸" "init-f:佛" "init-d:得" "init-t:特" "init-n:讷" "init-l:勒"
  "init-g:哥" "init-k:科" "init-h:喝" "init-j:鸡" "init-q:七" "init-x:希"
  "init-zh:知" "init-ch:吃" "init-sh:诗" "init-r:日" "init-z:资" "init-c:雌" "init-s:思"
  "init-y:衣" "init-w:乌"
  # 韵母
  "fin-a:啊" "fin-o:噢" "fin-e:鹅" "fin-i:衣" "fin-u:乌" "fin-v:迂"
  "fin-ai:哀" "fin-ei:诶" "fin-ui:威" "fin-ao:凹" "fin-ou:欧" "fin-iu:优" "fin-ie:耶" "fin-ve:约" "fin-er:儿"
  "fin-an:安" "fin-en:恩" "fin-in:因" "fin-un:温" "fin-vn:晕"
  "fin-ang:昂" "fin-eng:灯" "fin-ing:英" "fin-ong:东"
  # 整体认读音节
  "zt-zhi:知" "zt-chi:吃" "zt-shi:狮" "zt-ri:日" "zt-zi:资" "zt-ci:词" "zt-si:思"
  "zt-yi:衣" "zt-wu:乌" "zt-yu:迂" "zt-ye:耶" "zt-yue:约" "zt-yuan:圆" "zt-yin:音" "zt-yun:云" "zt-ying:英"
)

added=0
for entry in "${WORDS[@]}"; do
  slug="${entry%%:*}"
  hanzi="${entry##*:}"
  if [ -f "audio/$slug.m4a" ]; then continue; fi
  say -v Tingting -r 150 -o "$TMP/$slug.aiff" "$hanzi"
  afconvert -f m4af -d aac -b 64000 "$TMP/$slug.aiff" "audio/$slug.m4a"
  added=$((added + 1))
done
echo "added $added new audio files, total $(ls audio | wc -l | tr -d ' ')"
