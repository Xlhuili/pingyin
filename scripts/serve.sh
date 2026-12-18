#!/bin/zsh
# Serve the pinyin app on the Mac's Tailscale address only (default port 8787).
# Auto-detects the Tailscale IP; waits for Tailscale to come up after boot.
TAILSCALE=/usr/local/bin/tailscale
ADDR="${PINYIN_ADDR:-}"
if [ -z "$ADDR" ]; then
  until ADDR=$("$TAILSCALE" ip -4 2>/dev/null | head -1) && [ -n "$ADDR" ]; do
    sleep 2
  done
fi
PORT="${PINYIN_PORT:-8787}"
DIR="$(cd "$(dirname "$0")/.." && pwd)"

exec /usr/bin/python3 -m http.server "$PORT" --bind "$ADDR" --directory "$DIR"
