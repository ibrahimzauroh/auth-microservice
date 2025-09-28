FROM node:18-alpine
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm install --legacy-peer-deps
COPY . .
RUN npm run build:auth
EXPOSE 3000
CMD ["npm", "run", "start:auth:prod"]
