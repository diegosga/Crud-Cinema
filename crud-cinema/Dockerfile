# backend/Dockerfile

FROM node:lts-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Gere o cliente do Prisma
RUN npx prisma generate

RUN npm run build

EXPOSE ${PORT}
CMD ["npm", "run", "start:prod"]