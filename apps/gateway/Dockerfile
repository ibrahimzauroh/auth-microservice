FROM node:18-alpine
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm install --legacy-peer-deps
COPY . .
RUN npm run build:gateway
EXPOSE 3001
CMD ["npm", "run", "start:gateway:prod"]
