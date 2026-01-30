# base image

FROM node:20-alpine AS base

# create app directory
WORKDIR /app

# install system dependencies
RUN apk add --no-cache \
    bash \
    curl \
    mysql-client \
    python3 \
    make \
    g++

# dependencies stage
FROM base AS deps

# copy only package files for better caching
COPY package.json package-lock.json ./

# install only production dependencies
RUN npm ci --only=production

# runtime stage
FROM base AS runner

# set node environment
ENV NODE_ENV=production

# create non-root user (security best practice)
RUN addgroup -S app && adduser -S app -G app

# copy dependencies
COPY --from=deps /app/node_modules ./node_modules

# copy application source
COPY . . 

# fix permissions
RUN chown -R app:app /app

USER app 

# expose app port
EXPOSE 5000

# start the application
CMD ["node", "src/server.js"]

