# Requirements
Node.js (>= 18.x recommended)
Npm 

# Environment Variables

Both the gateway and auth service load environment variables from .env.
Example .env file:

# Shared
JWT_SECRET=supersecret
JWT_EXPIRES=1h

# Gateway
GATEWAY_PORT=3000

# Auth Service
AUTH_HOST=0.0.0.0
AUTH_PORT=3000
# MongoDB
MONGO_URL=mongodb://localhost:27017

# Running Locally
1. Install dependencies From project root
`npm install`

2. Start the Auth Microservice

`cd apps/authentication`
`npm run start:auth`

This starts the gateway on http://localhost:3000

3. Start the Gateway API
`cd apps/gateway`
`npm run start:gateway`

This starts the gateway on http://localhost:3001

4. Test

Swagger docs: http://localhost:3001/api

Register a user: POST /Auth/register

Login: POST /Auth/login

Fetch users (JWT required e.g `Authentication: Bearer <token>`): GET /Auth/users

# Running with Docker

Both services can be run with Docker Compose.

1. Build & Start Containers with `docker-compose up --build`

This will:

Build the authentication container

Build the gateway container

Start them with shared TCP network

2. Access Services

Gateway: http://localhost:3001

Swagger: http://localhost:3001/api

Auth microservice runs internally on auth:3000

3. Stop Containers with `docker-compose down`

# Project Structure
apps/
 ├── authentication/ # Auth microservice
 │   └── src/
 ├── gateway/        # Gateway API
 │   └── src/
config/              # Shared config
common/              # Shared DTOs, guards

# Useful Commands
apps are:
1. auth 
2. gateway

# Run only 
docker-compose up <app-name>

# Rebuild
docker-compose build <app-name>

# View logs
docker-compose logs -f <app-name>

