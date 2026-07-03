# Base Image
FROM node

# Create working directory
WORKDIR /app

# Copy package files first
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy remaining files
COPY . .


# Start application
CMD ["node", "index.js"]