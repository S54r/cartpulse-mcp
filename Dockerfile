FROM node:22-alpine

WORKDIR /app

COPY package.json mcp-stdio-proxy.mjs cartpulse-audit.mjs ./

ENTRYPOINT ["node", "/app/mcp-stdio-proxy.mjs"]
