#!/bin/zsh
set -e
cd "$(dirname "$0")"

if [[ ! -f .env.local && -z "$OPENAI_API_KEY" ]]; then
  echo "首次启动需要配置 AI Key（输入内容不会显示）："
  read -s "TRAINER_API_KEY?API Key: "
  echo
  umask 077
  {
    echo "OPENAI_API_KEY=$TRAINER_API_KEY"
    echo "AI_BASE_URL=https://fast2-api.com/v1"
    echo "AI_MODEL=gpt-5.5"
  } > .env.local
fi

if [[ ! -x .venv/bin/python ]]; then
  python3 -m venv .venv
fi

if ! .venv/bin/python -c "import pypdf" 2>/dev/null; then
  .venv/bin/pip install -r requirements.txt
fi

( sleep 1; open "http://127.0.0.1:8765" ) &
exec .venv/bin/python server.py
