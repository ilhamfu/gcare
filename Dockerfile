FROM oven/bun:1.3-slim AS base

WORKDIR /app
FROM base AS prepare

RUN bun install -g turbo@^2
COPY . .
RUN turbo prune web --docker

FROM base AS builder
COPY --from=prepare /app/out/json .
RUN bun install
COPY --from=prepare /app/out/full/ .
RUN bun run build


FROM oven/bun:1.3-alpine AS runner
WORKDIR /app

RUN adduser --system --uid 1001 nextjs
USER nextjs

COPY --from=builder --chown=nextjs:bun /app/apps/web/.next/standalone ./
COPY --from=builder --chown=nextjs:bun /app/apps/web/.next/static ./apps/web/.next/static
COPY --from=builder --chown=nextjs:bun /app/apps/web/public ./apps/web/public

CMD ["bun","run", "apps/web/server.js"]
