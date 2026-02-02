# Use official Node.js image
FROM node:20

# Set working directory
WORKDIR /usr/src/app

# Copy package.json and package-lock.json first
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy rest of the code
COPY . .

# Expose port (adjust if your app uses a different one)
EXPOSE 5173

# Run app in dev mode
CMD ["npm", "run", "dev", "--", "--host"]

