#!/usr/bin/env bash
# Copy the Plaza Show bundle to the server and run server-setup.sh.
# SSH asks for the password itself. This script does not store credentials.
set -euo pipefail

if [ "${1:-}" = "" ]; then
  echo "استفاده: $0 [user@]SERVER_IP" >&2
  echo "مثال:    $0 62.60.203.140" >&2
  exit 1
fi

TARGET="$1"
case "$TARGET" in
  *@*) ;;
  *) TARGET="root@${TARGET}" ;;
esac

DIR="$(cd "$(dirname "$0")" && pwd)"
BUNDLE="${DIR}/plaza-show-deploy.tar.gz"
if [ ! -f "$BUNDLE" ]; then
  echo "بسته کنار این اسکریپت نیست: ${BUNDLE}" >&2
  exit 1
fi

CTRL="/tmp/plaza-ssh-$$"
cleanup() {
  ssh -o ControlPath="$CTRL" -O exit "$TARGET" >/dev/null 2>&1 || true
  rm -f "$CTRL"
}
trap cleanup EXIT

SSH_OPTS=(
  -o ControlMaster=auto
  -o ControlPersist=180
  -o ControlPath="$CTRL"
  -o StrictHostKeyChecking=accept-new
)

echo "SSH رمز را می‌پرسد. رمز در هیچ فایلی ذخیره نمی‌شود."
ssh "${SSH_OPTS[@]}" -fN "$TARGET"

FILES=("$BUNDLE")
for extra in "$DIR"/node-v*-linux-*.tar.xz "$DIR"/node-v*-linux-*.tar.gz "$DIR"/node-v*-linux-*.tgz; do
  if [ -f "$extra" ]; then
    FILES+=("$extra")
    echo "بستهٔ آفلاین Node هم فرستاده می‌شود: $(basename "$extra")"
  fi
done

scp "${SSH_OPTS[@]}" "${FILES[@]}" "${TARGET}:/tmp/"
ssh "${SSH_OPTS[@]}" "$TARGET" "tar -xzf /tmp/plaza-show-deploy.tar.gz -C /tmp && bash /tmp/plaza-show/server-setup.sh"

echo "تمام. اگر نصب موفق بوده باشد سایت اینجاست: http://${TARGET#*@}/"
