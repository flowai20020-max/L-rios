#!/data/data/com.termux/files/usr/bin/bash
set -euo pipefail
ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PID_FILE="${ROOT_DIR}/.lirios-server.pid"
if [ -f "$PID_FILE" ]; then
  PID="$(cat "$PID_FILE" 2>/dev/null || true)"
  if [ -n "${PID}" ] && kill -0 "$PID" 2>/dev/null; then
    kill "$PID" 2>/dev/null || true
    echo "Servidor LÍRIOS encerrado."
  else
    echo "O servidor já estava parado."
  fi
  rm -f "$PID_FILE"
else
  echo "Nenhum servidor LÍRIOS registrado como ativo."
fi
