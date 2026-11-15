#!/usr/bin/env bash
# Builds the Namecheap release folder (and ZIP) from this project.
# Usage: scripts/build-release.sh [output-dir]
# Output: <output-dir>/warrior-within-namecheap-<version>.zip containing {help.warriorwith.in, warrior-private, START-HERE.txt}
# The website folder must be named exactly like the subdomain's document root folder in cPanel.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
VERSION="$(cat "$ROOT/backend/VERSION")"
OUT="${1:-$ROOT/release}"
SITE_DIR="help.warriorwith.in"   # = the subdomain's document root: /home/<cpanel-user>/help.warriorwith.in
NAME="warrior-within-namecheap-$VERSION"
DEST="$OUT/$NAME"
rm -rf "$DEST" && mkdir -p "$DEST"

# 1. Website files: the React app built for the PHP backend, plus the API entry file and web rules.
( cd "$ROOT/frontend" && VITE_DATA_SOURCE=php-api VITE_APP_VERSION="$VERSION" npx vite build --outDir "$DEST/$SITE_DIR" --emptyOutDir >/dev/null )
cp "$ROOT/backend/public/.htaccess" "$DEST/$SITE_DIR/.htaccess"
mkdir -p "$DEST/$SITE_DIR/api"
cp "$ROOT/backend/public/api/index.php" "$ROOT/backend/public/api/.htaccess" "$DEST/$SITE_DIR/api/"

# 2. Private folder: code, database changes, version, settings TEMPLATE (never a real config.php).
mkdir -p "$DEST/warrior-private"
cp -r "$ROOT/backend/app" "$ROOT/backend/database" "$DEST/warrior-private/"
cp "$ROOT/backend/VERSION" "$ROOT/backend/private/config.example.php" "$DEST/warrior-private/"
cp "$ROOT/backend/private/htaccess-deny.txt" "$DEST/warrior-private/.htaccess"
cp "$ROOT/docs/START-HERE.txt" "$DEST/START-HERE.txt" 2>/dev/null || true

# Safety checks: a release must never carry private settings, data, or sessions.
if find "$DEST" -name 'config.php' -o -name '*.sql.gz' -o -path '*/sessions/*' -o -path '*/logs/*' | grep -q .; then
  echo "REFUSING: release contains private settings or data" >&2; exit 1
fi
# The ZIP holds the two folders at its top level, so extracting it in the cPanel home folder puts
# each one exactly where it belongs.
( cd "$DEST" && rm -f "$OUT/$NAME.zip" && zip -qr "$OUT/$NAME.zip" . )
echo "$OUT/$NAME.zip"
