FROM node:20 AS base
WORKDIR /usr/app
COPY . .
RUN npm i
RUN npm run build

FROM node:20-alpine AS segunda
WORKDIR /usr/app
COPY --from=base /usr/app/package*.json ./
COPY --from=base /usr/app/out ./dist
RUN npm install --only=production

FROM nginx:1.29.3-alpine3.22
COPY --from=segunda /usr/app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]