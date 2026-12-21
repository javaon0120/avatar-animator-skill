#!/bin/zsh
set -eu
cd -- "${0:A:h}"
if [[ -d plugins/avatar-animator/persona-mcp ]]; then
  cd plugins/avatar-animator
fi
if ! command -v node >/dev/null; then
  export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
fi
if ! command -v node >/dev/null || ! node -e 'process.exit(Number(process.versions.node.split(".")[0]) < 22 ? 1 : 0)'; then
  echo 'Avatar Animator 需要 Node.js 22 或更高版本。安装后请重新打开。' >&2
  exit 1
fi
exec node persona-mcp/server.mjs --open
