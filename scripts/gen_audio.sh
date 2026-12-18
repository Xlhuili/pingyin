#!/bin/zsh
# Generate pronunciation audio for nasal-final word pairs using macOS Tingting voice.
set -e
cd "$(dirname "$0")/.."
mkdir -p audio
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT

WORDS=(
  "an1:安" "ang2:昂" "ban1:班" "bang1:帮" "ban4:半" "bang4:棒"
  "lan2:蓝" "lang2:狼" "shan1:山" "shang1:伤" "gan3:敢" "gang3:港"
  "pen2:盆" "peng2:朋" "fen1:分" "feng1:风" "zhen1:真" "zheng1:争"
  "shen1:身" "sheng1:生" "chen2:陈" "cheng2:成"
  "xin1:心" "xing1:星" "jin1:金" "jing1:京" "lin2:林" "ling2:铃"
  "min2:民" "ming2:明" "qin1:亲" "qing1:清" "yin1:音" "ying1:英"
  "jin4:近" "jing4:静" "pin1:拼" "ping2:平"
  "chuan2:船" "chuang2:床" "guan1:关" "guang1:光"
  "wan3:碗" "wang3:网" "huan2:环" "huang2:黄"
  "lun2:轮" "long2:龙" "chun1:春" "chong1:冲"
)

for entry in "${WORDS[@]}"; do
  slug="${entry%%:*}"
  hanzi="${entry##*:}"
  say -v Tingting -r 150 -o "$TMP/$slug.aiff" "$hanzi"
  afconvert -f m4af -d aac -b 64000 "$TMP/$slug.aiff" "audio/$slug.m4a"
done
echo "generated $(ls audio | wc -l | tr -d ' ') audio files"
