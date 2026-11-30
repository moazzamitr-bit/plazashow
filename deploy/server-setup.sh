#!/bin/bash
# Install Plaza Show on the server. Run as root from the extracted bundle.
# No passwords are read or stored by this script.
set -euo pipefail

LOG="/var/log/plaza-show-setup.log"
APP_DIR="/opt/plaza-show"
SERVICE_NAME="plaza-show"
NODE_MIN_MAJOR=20
NODE_MIN_MINOR=9
FALLBACK_NODE_VERSION="v26.13.1"

mkdir -p "$(dirname "$LOG")"
touch "$LOG"

log() {
  printf '%s\n' "$*" | tee -a "$LOG"
}

die() {
  log "خطا: $*"
  exit 1
}

if [ "$(id -u)" -ne 0 ]; then
  die "این اسکریپت را با کاربر root اجرا کنید."
fi

SRC="$(cd "$(dirname "$0")" && pwd)"
[ -f "$SRC/server.js" ] || die "server.js کنار اسکریپت پیدا نشد. بسته را کامل باز کنید."
[ -f "$SRC/public/poster.jpg" ] || die "پوستر رسمی در public/poster.jpg پیدا نشد."

export PATH="/usr/local/bin:${PATH}"

node_arch() {
  case "$(uname -m)" in
    x86_64) printf 'x64\n' ;;
    aarch64|arm64) printf 'arm64\n' ;;
    *) uname -m ;;
  esac
}

node_is_new_enough() {
  command -v node >/dev/null 2>&1 || return 1
  node -e "const [maj,min]=process.versions.node.split('.').map(Number); process.exit((maj>${NODE_MIN_MAJOR} || (maj===${NODE_MIN_MAJOR} && min>=${NODE_MIN_MINOR})) ? 0 : 1)"
}

install_node_archive() {
  local archive="$1"
  local dest="/usr/local/lib/nodejs"
  local extracted
  mkdir -p "$dest"
  case "$archive" in
    *.tar.xz) tar -xJf "$archive" -C "$dest" ;;
    *.tar.gz|*.tgz) tar -xzf "$archive" -C "$dest" ;;
    *) return 1 ;;
  esac
  extracted="$(find "$dest" -maxdepth 1 -type d -name 'node-v*-linux-*' | sort -V | tail -n 1)"
  [ -n "$extracted" ] || return 1
  ln -sfn "$extracted" "$dest/current"
  ln -sfn "$dest/current/bin/node" /usr/local/bin/node
  ln -sfn "$dest/current/bin/npm" /usr/local/bin/npm
  ln -sfn "$dest/current/bin/npx" /usr/local/bin/npx
  hash -r
  log "Node از بستهٔ آفلاین/رسمی نصب شد: $(/usr/local/bin/node -v) ← ${archive}"
}

find_offline_node() {
  local arch="$1"
  local dir candidate
  for dir in "$SRC" /tmp "$(dirname "$SRC")"; do
    [ -d "$dir" ] || continue
    for candidate in "$dir"/node-v*-linux-"$arch".tar.xz "$dir"/node-v*-linux-"$arch".tar.gz "$dir"/node-v*-linux-"$arch".tgz; do
      if [ -f "$candidate" ]; then
        printf '%s\n' "$candidate"
        return 0
      fi
    done
  done
  return 1
}

lts_version() {
  local json
  json="$(curl -fsSL --max-time 30 https://nodejs.org/dist/index.json 2>/dev/null || true)"
  if [ -z "$json" ]; then
    printf '%s\n' "$FALLBACK_NODE_VERSION"
    return 0
  fi
  printf '%s\n' "$json" | awk '
    match($0, /"version":"(v[0-9.]+)"/) {
      ver = substr($0, RSTART + 11, RLENGTH - 12)
    }
    /"lts":"[^"]+"/ {
      print ver
      exit
    }
  '
}

try_nodesource() {
  local major="$1"
  local setup=""
  if command -v apt-get >/dev/null 2>&1; then
    setup="https://deb.nodesource.com/setup_${major}.x"
    curl -fsSL --max-time 45 "$setup" | bash || return 1
    DEBIAN_FRONTEND=noninteractive apt-get install -y nodejs || return 1
  elif command -v dnf >/dev/null 2>&1; then
    setup="https://rpm.nodesource.com/setup_${major}.x"
    curl -fsSL --max-time 45 "$setup" | bash || return 1
    dnf install -y nodejs || return 1
  elif command -v yum >/dev/null 2>&1; then
    setup="https://rpm.nodesource.com/setup_${major}.x"
    curl -fsSL --max-time 45 "$setup" | bash || return 1
    yum install -y nodejs || return 1
  else
    return 1
  fi
  hash -r
  node_is_new_enough
}

install_official_tarball() {
  local arch ver ext url dest
  arch="$(node_arch)"
  ver="$(lts_version)"
  [ -n "$ver" ] || ver="$FALLBACK_NODE_VERSION"
  if command -v xz >/dev/null 2>&1 || command -v unxz >/dev/null 2>&1; then
    ext="tar.xz"
  else
    ext="tar.gz"
  fi
  url="https://nodejs.org/dist/${ver}/node-${ver}-linux-${arch}.${ext}"
  dest="/tmp/node-${ver}-linux-${arch}.${ext}"
  log "دانلود Node از nodejs.org: ${url}"
  curl -fL --retry 3 --max-time 180 -o "$dest" "$url" || return 1
  install_node_archive "$dest"
}

ensure_node() {
  if node_is_new_enough; then
    log "Node موجود است: $(node -v)"
    return 0
  fi

  local offline=""
  if offline="$(find_offline_node "$(node_arch)")"; then
    log "بستهٔ آفلاین Node پیدا شد: ${offline}"
    install_node_archive "$offline"
    node_is_new_enough && return 0
  fi

  local ver major
  ver="$(lts_version)"
  major="${ver#v}"
  major="${major%%.*}"
  log "تلاش برای نصب Node ${ver} از NodeSource"
  if try_nodesource "$major"; then
    log "NodeSource نصب شد: $(node -v)"
    return 0
  fi
  log "NodeSource در دسترس نبود. دریافت بستهٔ رسمی از nodejs.org"
  install_official_tarball
  node_is_new_enough || die "نسخهٔ Node بعد از نصب هنوز مناسب نیست. حداقل ۲۰٫۹ لازم است."
}

ensure_nginx() {
  if command -v nginx >/dev/null 2>&1; then
    log "nginx از قبل نصب است: $(nginx -v 2>&1)"
    return 0
  fi
  log "نصب nginx"
  if command -v apt-get >/dev/null 2>&1; then
    DEBIAN_FRONTEND=noninteractive apt-get update
    DEBIAN_FRONTEND=noninteractive apt-get install -y nginx
  elif command -v dnf >/dev/null 2>&1; then
    dnf install -y nginx
  elif command -v yum >/dev/null 2>&1; then
    yum install -y nginx
  else
    die "nginx پیدا نشد و مدیر بستهٔ apt/dnf/yum هم نیست."
  fi
}

port_80_owner() {
  if command -v ss >/dev/null 2>&1; then
    ss -ltnp 'sport = :80' 2>/dev/null || true
  elif command -v netstat >/dev/null 2>&1; then
    netstat -ltnp 2>/dev/null | awk '/:80 / {print}' || true
  fi
}

backup_default_sites() {
  local f stamp target
  stamp="$(date +%Y%m%d%H%M%S)"
  local found=0
  for f in /etc/nginx/sites-enabled/default /etc/nginx/conf.d/default.conf; do
    if [ -e "$f" ] || [ -L "$f" ]; then
      found=1
      if [ -L "$f" ]; then
        target="$(readlink -f "$f" || true)"
        if [ -n "$target" ] && [ -e "$target" ]; then
          cp -a "$target" "${target}.bak.${stamp}"
          log "سایت پیش‌فرض پورت ۸۰ پشتیبان گرفته شد: ${target} → ${target}.bak.${stamp}"
        fi
        rm -f "$f"
        log "پیوند فعال سایت پیش‌فرض برداشته شد: ${f}"
      else
        cp -a "$f" "${f}.bak.${stamp}"
        mv "$f" "${f}.disabled.${stamp}"
        log "سایت پیش‌فرض پورت ۸۰ پشتیبان گرفته شد و کنار گذاشته شد: ${f}.bak.${stamp}"
      fi
    fi
  done
  if [ "$found" -eq 0 ]; then
    log "سایت پیش‌فرض جداگانه‌ای برای پورت ۸۰ پیدا نشد."
  fi
}

write_nginx_site() {
  local file="$1"
  local v6="$2"
  local listen80="listen 80;"
  local listen6=""
  if ! grep -Rns "default_server" /etc/nginx/sites-enabled /etc/nginx/conf.d 2>/dev/null | grep -v plaza-show | grep -q default_server; then
    listen80="listen 80 default_server;"
    if [ "$v6" = "1" ]; then
      listen6="    listen [::]:80 default_server;"
    fi
  elif [ "$v6" = "1" ]; then
    listen6="    listen [::]:80;"
  fi
  cat > "$file" <<EOF
server {
    ${listen80}
${listen6}
    server_name _;
    client_max_body_size 16m;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_read_timeout 60s;
    }
}
EOF
}

configure_nginx() {
  local owners
  owners="$(port_80_owner || true)"
  if [ -n "$owners" ] && ! printf '%s\n' "$owners" | grep -qi nginx; then
    log "پورت ۸۰ را فرآیندی غیر از nginx گرفته است. برای اینکه سرویس فعلی خراب نشود، nginx را روی ۸۰ فعال نکردم."
    log "$owners"
    log "برنامه روی http://127.0.0.1:3000 در حال اجراست."
    return 2
  fi

  backup_default_sites

  local site_file enabled
  if [ -d /etc/nginx/sites-available ]; then
    mkdir -p /etc/nginx/sites-enabled
    site_file="/etc/nginx/sites-available/plaza-show"
    enabled="/etc/nginx/sites-enabled/plaza-show"
  else
    mkdir -p /etc/nginx/conf.d
    site_file="/etc/nginx/conf.d/plaza-show.conf"
    enabled=""
  fi

  if [ -n "$enabled" ]; then
    ln -sfn "$site_file" "$enabled"
  fi

  write_nginx_site "$site_file" 1
  if ! nginx -t >>"$LOG" 2>&1; then
    log "پیکربندی با IPv6 قبول نشد. بدون IPv6 دوباره نوشته می‌شود."
    write_nginx_site "$site_file" 0
    nginx -t
  fi

  systemctl enable nginx
  if ! systemctl reload nginx; then
    systemctl restart nginx
  fi
  log "nginx روی پورت ۸۰ به 127.0.0.1:3000 وصل شد. فایل: ${site_file}"
}

install_app() {
  systemctl stop "$SERVICE_NAME" 2>/dev/null || true
  mkdir -p "$APP_DIR"
  if [ "$SRC" != "$APP_DIR" ]; then
    find "$APP_DIR" -mindepth 1 -maxdepth 1 -exec rm -rf {} +
    cp -a "$SRC"/. "$APP_DIR"/
  fi
  if ! id plaza >/dev/null 2>&1; then
    useradd --system --home-dir "$APP_DIR" --no-create-home --shell /bin/false plaza
  fi
  chown -R plaza:plaza "$APP_DIR"
  if command -v restorecon >/dev/null 2>&1; then
    restorecon -Rv "$APP_DIR" >>"$LOG" 2>&1 || true
  fi
}

install_service() {
  local node_bin
  node_bin="$(command -v node)"
  cat > "/etc/systemd/system/${SERVICE_NAME}.service" <<EOF
[Unit]
Description=Plaza Show
After=network.target

[Service]
Type=simple
User=plaza
Group=plaza
WorkingDirectory=${APP_DIR}
Environment=NODE_ENV=production
Environment=PORT=3000
Environment=HOSTNAME=127.0.0.1
ExecStart=${node_bin} ${APP_DIR}/server.js
Restart=on-failure
RestartSec=3
NoNewPrivileges=true

[Install]
WantedBy=multi-user.target
EOF
  systemctl daemon-reload
  systemctl enable "$SERVICE_NAME"
  systemctl restart "$SERVICE_NAME"
}

wait_for_local_app() {
  local i
  for i in 1 2 3 4 5 6 7 8 9 10 11 12; do
    if curl -fsS -o /dev/null --max-time 3 http://127.0.0.1:3000/; then
      return 0
    fi
    sleep 0.5
  done
  return 1
}

verify() {
  local code poster
  wait_for_local_app || die "سرویس روی 127.0.0.1:3000 پاسخ نداد. journalctl -u ${SERVICE_NAME} را ببینید."
  code="$(curl -s -o /tmp/plaza-show-home.html -w '%{http_code}' --max-time 10 http://127.0.0.1:3000/)"
  log "بررسی برنامه روی پورت ۳۰۰۰: HTTP ${code}"
  [ "$code" = "200" ] || die "صفحهٔ اصلی کد ${code} برگرداند."
  grep -q "پلازا شو" /tmp/plaza-show-home.html || die "متن پلازا شو در صفحه دیده نشد."
  poster="$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 http://127.0.0.1:3000/poster.jpg)"
  log "بررسی پوستر: HTTP ${poster}"
  [ "$poster" = "200" ] || die "پوستر از برنامه سرو نشد."

  if curl -fsS -o /dev/null --max-time 5 http://127.0.0.1/; then
    code="$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 http://127.0.0.1/)"
    log "بررسی nginx روی پورت ۸۰: HTTP ${code}"
    [ "$code" = "200" ] || die "nginx کد ${code} برگرداند."
  fi
}

if command -v getenforce >/dev/null 2>&1 && [ "$(getenforce)" = "Enforcing" ]; then
  if command -v setsebool >/dev/null 2>&1; then
    setsebool -P httpd_can_network_connect 1 || true
  fi
fi

log "شروع نصب پلازا شو"
ensure_node
ensure_nginx
install_app
install_service
if ! configure_nginx; then
  verify
  log "برنامه نصب شد، ولی nginx روی پورت ۸۰ فعال نشد چون پورت را سرویس دیگری گرفته است."
  exit 1
fi
verify
log "نصب تمام شد. سایت: http://62.60.203.140/"
log "سرویس: systemctl status ${SERVICE_NAME}"
