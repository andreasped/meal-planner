FROM node:alpine

WORKDIR /app

# Caching
COPY package*.json ./

RUN npm install

COPY . .

# Build before "npm start"
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]