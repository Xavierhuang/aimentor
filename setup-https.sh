#!/usr/bin/env bash
# One-time HTTPS setup for goldeneggs.co on 146.190.126.48
# Usage: CERTBOT_EMAIL=you@example.com SSHPASS='yourpassword' ./setup-https.sh
#    or: SSHPASS='yourpassword' ./setup-https.sh you@example.com

set -e

SERVER="146.190.126.48"
USER="root"
DOMAIN="goldeneggs.co"

if [ -z "$SSHPASS" ]; then
  echo "Set SSHPASS: SSHPASS='yourpassword' ./setup-https.sh you@example.com"
  exit 1
fi

CERTBOT_EMAIL="${CERTBOT_EMAIL:-$1}"
if [ -z "$CERTBOT_EMAIL" ]; then
  echo "Provide email for Let's Encrypt: CERTBOT_EMAIL=you@example.com ./setup-https.sh"
  exit 1
fi

if ! command -v sshpass &>/dev/null; then
  echo "Install sshpass first: brew install sshpass (macOS)"
  exit 1
fi

echo "Installing nginx and certbot on server..."
sshpass -e ssh -o StrictHostKeyChecking=no "${USER}@${SERVER}" "apt-get update -qq ; apt-get install -y -qq nginx certbot python3-certbot-nginx"

echo "Writing nginx config for ${DOMAIN}..."
TMP_CONF=$(mktemp)
cat > "$TMP_CONF" << EOF
server {
    listen 80;
    server_name ${DOMAIN} www.${DOMAIN};
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_cache_bypass \$http_upgrade;
    }
}
EOF
sshpass -e scp -o StrictHostKeyChecking=no "$TMP_CONF" "${USER}@${SERVER}:/etc/nginx/sites-available/goldeneggs"
rm -f "$TMP_CONF"
sshpass -e ssh -o StrictHostKeyChecking=no "${USER}@${SERVER}" "rm -f /etc/nginx/sites-enabled/default ; ln -sf /etc/nginx/sites-available/goldeneggs /etc/nginx/sites-enabled/ ; nginx -t && systemctl reload nginx"

echo "Getting SSL certificate from Let's Encrypt..."
sshpass -e ssh -o StrictHostKeyChecking=no "${USER}@${SERVER}" "certbot --nginx -d ${DOMAIN} -d www.${DOMAIN} --non-interactive --agree-tos -m ${CERTBOT_EMAIL}"

echo "Allowing ports 80 and 443 in firewall..."
sshpass -e ssh -o StrictHostKeyChecking=no "${USER}@${SERVER}" "ufw allow 80 ; ufw allow 443 ; ufw --force enable 2>/dev/null || true"

echo "HTTPS setup done. Visit https://${DOMAIN}"
echo "Certbot will auto-renew. Test with: certbot renew --dry-run"
