#!/usr/bin/env bash
# Restore /screen to the original kiosk look (direction C) after the dark "B"
# experiment: fresh copies of the 11 /kiosk screens, imports pointed back to
# /kiosk, and only the reading-distance text-size bump applied. /kiosk is
# read, never written.
set -euo pipefail
cd "$(dirname "$0")/.."
K=src/app/kiosk
S=src/app/screen

rm -f "$S/stone-theme.css" "$S/components/SiteMapTile.tsx"
rm -rf "$S/screens"
mkdir -p "$S/screens"
cp "$K"/screens/*.tsx "$S/screens/"
cp "$K/components/ScreenRouter.tsx" "$K/components/ScreenHeader.tsx" "$S/components/"

sed -i -E \
  -e "s#from '\.\./components/ScreenHeader'#from '@@LOCAL@@'#" \
  -e "s#from '\.\./components/([A-Za-z]+)'#from '../../kiosk/components/\1'#" \
  -e "s#from '\.\./(language|content|lib|navigation|kiosk-theme)#from '../../kiosk/\1#" \
  -e "s#from '@@LOCAL@@'#from '../components/ScreenHeader'#" \
  "$S"/screens/*.tsx
sed -i -E \
  -e "s#from '\./([A-Za-z]+)'#from '../../kiosk/components/\1'#" \
  -e "s#from '\.\./(language|content|lib|navigation|kiosk-theme)#from '../../kiosk/\1#" \
  "$S/components/ScreenRouter.tsx" "$S/components/ScreenHeader.tsx"

# Nothing under 16px at kiosk reading distance
sed -i -E 's/text-\[0\.7rem\]/text-[1rem]/g; s/text-\[0\.8rem\]/text-[1.05rem]/g; s/text-\[0\.85rem\]/text-[1.1rem]/g; s/text-\[0\.9rem\]/text-[1.1rem]/g; s/text-\[0\.95rem\]/text-[1.15rem]/g; s/clamp\(0\.7rem,/clamp(0.95rem,/g; s/clamp\(0\.75rem,/clamp(0.95rem,/g; s/clamp\(0\.8rem,/clamp(1rem,/g; s/clamp\(0\.85rem,/clamp(1rem,/g; s/clamp\(0\.9rem,/clamp(1.05rem,/g; s/clamp\(0\.95rem,/clamp(1.1rem,/g; s/clamp\(1rem,1\.1vw,1\.25rem\)/clamp(1.2rem,1.3vw,1.5rem)/g' \
  "$S"/screens/*.tsx "$S/components/ScreenHeader.tsx"

echo "Import yang belum benar (harus kosong):"
grep -hoE "from '\.\./[^']*'" "$S"/screens/*.tsx | grep -v "kiosk/\|components/ScreenHeader" || true

npx prettier --write "$S" > /dev/null
echo "== LINT =="; npx eslint "$S"
echo "== BUILD =="; npm run build 2>&1 | grep -E "Compiled|Failed|rror|/screen" | head -8
echo "== /kiosk diubah? (harus kosong) =="; git status --short "$K"
