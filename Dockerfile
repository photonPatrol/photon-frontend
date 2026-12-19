# Stage 1: Build the application
FROM node:18 AS build

LABEL authors="photonteam"
LABEL project="photon/photon-frontend"
LABEL tag="1.0.0"

# Set the working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Build the application
RUN npm run build

#--------------------------------------------------------------
# Stage 2: Serve the application with a lightweight web server
FROM nginx:alpine
# Copy the build output from the previous stage
COPY --from=build /app/dist /usr/share/nginx/html

COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose the port nginx is running on
EXPOSE 80

# Start nginx server
CMD ["nginx", "-g", "daemon off;"]
