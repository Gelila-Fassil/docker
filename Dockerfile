FROM node:22-alpine

WORKDIR /app

RUN corepack enable

COPY package.json pnpm-lock.yaml ./

RUN pnpm install

COPY prisma ./prisma/
COPY prisma.config.ts ./

RUN npx prisma generate

COPY . .

RUN pnpm run build

EXPOSE 3000

CMD ["sh", "-c", "npx prisma db push && pnpm start"]