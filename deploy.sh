#!/usr/bin/env bash
# Deploy Next.js app to 146.190.126.48 via sshpass.
# Usage: ./deploy.sh   (set SSHPASS below or export SSHPASS before running)

set -e

SERVER="146.190.126.48"
USER="root"
REMOTE_DIR="/var/www/goldeneggs"

# Set password when running: SSHPASS='yourpassword' ./deploy.sh
if [ -z "$SSHPASS" ]; then
  echo "Set SSHPASS: SSHPASS='yourpassword' ./deploy.sh"
  exit 1
fi

if ! command -v sshpass &>/dev/null; then
  echo "Install sshpass first: brew install sshpass (macOS) or apt install sshpass (Linux)"
  exit 1
fi

echo "Ensuring Node.js and pm2 on server (one-time setup if missing)..."
sshpass -e ssh -o StrictHostKeyChecking=no "${USER}@${SERVER}" 'bash -s' << 'REMOTE'
if ! command -v node &>/dev/null; then
  echo "Installing Node.js 20.x and build tools..."
  export DEBIAN_FRONTEND=noninteractive
  apt-get update -qq
  apt-get install -y -qq curl ca-certificates build-essential python3
  curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
  apt-get install -y -qq nodejs
fi
if ! command -v pm2 &>/dev/null; then
  echo "Installing pm2..."
  npm install -g pm2
fi
REMOTE

echo "Ensuring remote directory exists..."
sshpass -e ssh -o StrictHostKeyChecking=no "${USER}@${SERVER}" "mkdir -p ${REMOTE_DIR}"

echo "Syncing project to ${USER}@${SERVER}:${REMOTE_DIR} ..."
sshpass -e rsync -avz --progress \
  -e "ssh -o StrictHostKeyChecking=no" \
  --exclude 'node_modules' \
  --exclude '.next' \
  --exclude '.git' \
  --exclude 'deploy.sh' \
  ./ "${USER}@${SERVER}:${REMOTE_DIR}/"

if [ -f .env ]; then
  echo "Copying .env to server..."
  sshpass -e scp -o StrictHostKeyChecking=no .env "${USER}@${SERVER}:${REMOTE_DIR}/.env"
else
  echo "WARNING: No .env file found. Create .env with ELEVENLABS_API_KEY and OPENAI_API_KEY, then re-run deploy."
fi

echo "Running install, build and restart on server..."
sshpass -e ssh -o StrictHostKeyChecking=no "${USER}@${SERVER}" "cd ${REMOTE_DIR} && npm install && npm run build && (pm2 restart goldeneggs 2>/dev/null || pm2 start npm --name goldeneggs -- start)"

echo "Deploy done."
