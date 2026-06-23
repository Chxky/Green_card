FROM node:20-alpine AS build
WORKDIR /app

# Copy root and workspace package files
COPY package*.json ./
COPY backend/package.json ./backend/
COPY dashboard/package.json ./dashboard/
COPY wallet/package.json ./wallet/

RUN npm install

# Copy required source code
COPY wallet ./wallet
COPY dashboard ./dashboard

WORKDIR /app/dashboard
RUN npm run build

FROM nginx:alpine
COPY dashboard/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dashboard/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
