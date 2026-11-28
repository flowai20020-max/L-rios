#!/data/data/com.termux/files/usr/bin/bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PORT="${PORT:-8765}"
URL="http://127.0.0.1:${PORT}/"
PID_FILE="${ROOT_DIR}/.lirios-server.pid"
LOG_FILE="${ROOT_DIR}/.lirios-server.log"

if ! command -v python3 >/dev/null 2>&1; then
  echo "Python 3 não foi encontrado no Termux. Instale com: pkg install python"
  exit 1
fi

# Reaproveita um servidor já ativo nesta porta, se ele responder.
if ! python3 -c 'import sys,urllib.request; urllib.request.urlopen(sys.argv[1], timeout=1).read(1)' "$URL" >/dev/null 2>&1; then
  if [ -f "$PID_FILE" ]; then
    OLD_PID="$(cat "$PID_FILE" 2>/dev/null || true)"
    if [ -n "${OLD_PID}" ] && kill -0 "$OLD_PID" 2>/dev/null; then
      kill "$OLD_PID" 2>/dev/null || true
    fi
  fi
  nohup python3 -m http.server "$PORT" --bind 127.0.0.1 --directory "$ROOT_DIR" >"$LOG_FILE" 2>&1 &
  echo "$!" > "$PID_FILE"
  sleep 1
fi

if ! python3 -c 'import sys,urllib.request; urllib.request.urlopen(sys.argv[1], timeout=2).read(1)' "$URL" >/dev/null 2>&1; then
  echo "Não consegui iniciar o servidor na porta ${PORT}."
  echo "Veja o log: ${LOG_FILE}"
  exit 1
fi

echo "LÍRIOS está rodando em: ${URL}"
if command -v termux-open-url >/dev/null 2>&1; then
  termux-open-url "$URL" || echo "Abra manualmente: ${URL}"
else
  echo "Abra o Chrome no próprio celular e acesse: ${URL}"
fi
