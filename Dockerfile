# Bếp Nhà Mình: the chatbot as a web service.
#
#   docker build -t bep-nha-minh .
#   docker run --rm --init -p 3000:3000 -v bnm-logs:/app/logs \
#     -e ANTHROPIC_API_KEY -e RESTAURANT_TIME=11:30 bep-nha-minh
#
# Settings are environment variables, listed in src/server/main.ts. The logs (turn log, step
# logs, audit log) hold customers' names and phone numbers: keep the volume private.

FROM node:22-slim AS deps
WORKDIR /app
COPY package.json package-lock.json ./
# Production dependencies only; tsx runs the TypeScript as is, so there is no build step.
RUN npm ci --omit=dev --no-audit --no-fund

FROM node:22-slim
ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=3000 \
    AGENT_LOG_DIR=/app/logs \
    TURN_LOG=/app/logs/turns.jsonl
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY package.json tsconfig.json ./
COPY agents ./agents
COPY eval-kit/src ./eval-kit/src
COPY eval-kit/data ./eval-kit/data
COPY src ./src
COPY web ./web
RUN mkdir logs && chown node:node logs
VOLUME /app/logs
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s \
  CMD node -e "fetch('http://127.0.0.1:'+process.env.PORT+'/api/health').then(r=>process.exit(r.ok?0:1),()=>process.exit(1))"
CMD ["node", "--import", "tsx", "src/server/main.ts"]
