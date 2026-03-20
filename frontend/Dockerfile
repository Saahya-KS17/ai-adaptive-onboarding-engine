# Base image for Node frontend
FROM node:18-alpine

# Set working directory
WORKDIR /app/frontend

# Copy package files and install dependencies
COPY frontend/package*.json ./
RUN npm install

# Copy frontend source
COPY frontend/ .

# Expose Vite's default port
EXPOSE 5174

# Start frontend development server in host mode
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
