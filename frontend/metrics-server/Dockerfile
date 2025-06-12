FROM node:20
WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 9100
CMD ["node", "metrics-server.js"]
