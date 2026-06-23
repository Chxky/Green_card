FROM node:20-alpine
WORKDIR /app

# Copy root and workspace package files
COPY package*.json ./
COPY backend/package.json ./backend/
COPY dashboard/package.json ./dashboard/
COPY wallet/package.json ./wallet/

# Install all dependencies (workspaces)
RUN npm install

# Copy the required source code
COPY wallet ./wallet
COPY backend ./backend

WORKDIR /app/backend
EXPOSE 5000
CMD ["npm", "start"]
