# Conteneur où tournent Pi et les tests : aucun identifiant, et yfinance lui-même n'est pas installé.
FROM node:24-bookworm-slim AS node
RUN npm install -g --ignore-scripts @earendil-works/pi-coding-agent@1.3.0

FROM python:3.12-slim-bookworm
RUN apt-get update && apt-get install -y --no-install-recommends bash ca-certificates git ripgrep && rm -rf /var/lib/apt/lists/*
COPY --from=node /usr/local/bin/node /usr/local/bin/node
COPY --from=node /usr/local/lib/node_modules /usr/local/lib/node_modules
RUN ln -s "$(node -p "const p='/usr/local/lib/node_modules/@earendil-works/pi-coding-agent/';const b=require(p+'package.json').bin;p+(b.pi||b)")" /usr/local/bin/pi
COPY requirements.txt /tmp/
RUN pip install --no-cache-dir -r /tmp/requirements.txt
RUN useradd -m bot
COPY --chown=bot models.json settings.json /home/bot/.pi/agent/
COPY limite.ts /home/bot/limite.ts
USER bot
ENV PI_OFFLINE=1 PI_TELEMETRY=0 PYTHONDONTWRITEBYTECODE=1
WORKDIR /workspace
