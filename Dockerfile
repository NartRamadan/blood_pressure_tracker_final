# Node.js API + static pages (Express). MySQL runs in its own container (docker-compose.yml).
FROM node:22-alpine

WORKDIR /app

# Dependencies first: this layer is rebuilt only when package*.json change.
COPY package.json package-lock.json ./
# npm ci installs exactly the versions in package-lock.json.
RUN npm ci --omit=dev

# Application code last: it changes most often.
# Owned by "node" because index.js rewrites swagger-output.json at start-up.
COPY --chown=node:node . .

# Do not run as root inside the container.
USER node

EXPOSE 3000
CMD ["node", "index.js"]
