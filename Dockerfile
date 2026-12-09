# syntax=docker/dockerfile:1

# ---------- Base ----------
FROM node:20-alpine AS base
# libc6-compat is needed by some native modules (e.g. sharp) on Alpine
RUN apk add --no-cache libc6-compat
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1 \
    HUSKY=0

# ---------- Dependencies ----------
FROM base AS deps
COPY package.json package-lock.json ./
RUN npm ci

# ---------- sharp (for next/image optimization) ----------
# Next.js 13.x standalone output does not reliably trace sharp, so install it
# separately and point Next.js to it via NEXT_SHARP_PATH.
FROM base AS sharp
WORKDIR /sharp
RUN npm init -y >/dev/null \
    && npm install --omit=dev --no-audit --no-fund sharp@0.32.6

# ---------- Build ----------
FROM base AS builder
# NEXT_PUBLIC_* variables are inlined into the client bundle at build time,
# so they must be provided as build arguments.
ARG NEXT_PUBLIC_DEVELOPMENT_BASE_URL
ARG NEXT_PUBLIC_PRODUCTION_BASE_URL
ARG NEXT_PUBLIC_APP_URL
ARG NEXT_PUBLIC_TAX_RATE
ARG NEXT_PUBLIC_PAYPAL_CLIENT_ID
ARG NEXT_PUBLIC_PAYPAL_CLIENT_ID_DEVELOPMENT
ARG NEXT_PUBLIC_NEXT_AUTH_SECRET
ARG NEXT_PUBLIC_ACCESS_TOKEN_SECRET
ENV NEXT_PUBLIC_DEVELOPMENT_BASE_URL=$NEXT_PUBLIC_DEVELOPMENT_BASE_URL \
    NEXT_PUBLIC_PRODUCTION_BASE_URL=$NEXT_PUBLIC_PRODUCTION_BASE_URL \
    NEXT_PUBLIC_APP_URL=$NEXT_PUBLIC_APP_URL \
    NEXT_PUBLIC_TAX_RATE=$NEXT_PUBLIC_TAX_RATE \
    NEXT_PUBLIC_PAYPAL_CLIENT_ID=$NEXT_PUBLIC_PAYPAL_CLIENT_ID \
    NEXT_PUBLIC_PAYPAL_CLIENT_ID_DEVELOPMENT=$NEXT_PUBLIC_PAYPAL_CLIENT_ID_DEVELOPMENT \
    NEXT_PUBLIC_NEXT_AUTH_SECRET=$NEXT_PUBLIC_NEXT_AUTH_SECRET \
    NEXT_PUBLIC_ACCESS_TOKEN_SECRET=$NEXT_PUBLIC_ACCESS_TOKEN_SECRET

COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# ---------- Runtime ----------
FROM base AS runner
ENV NODE_ENV=production \
    PORT=3000 \
    HOSTNAME=0.0.0.0 \
    NEXT_SHARP_PATH=/sharp/node_modules/sharp

RUN addgroup -S -g 1001 nodejs && adduser -S -u 1001 -G nodejs nextjs

COPY --from=sharp /sharp/node_modules /sharp/node_modules

# Standalone server + its traced dependencies
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
# Static assets are not included in standalone output; copy them explicitly
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/public ./public

USER nextjs
EXPOSE 3000

CMD ["node", "server.js"]
