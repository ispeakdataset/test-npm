# tiny-node-api

A super small Node.js/Express API you can deploy or use as a starter.

## Endpoints
- `GET /health` → `{ status, uptime }`
- `GET /time` → current ISO timestamp
- `POST /echo` → echos JSON body and request headers

Includes: Helmet, CORS, rate-limiting, Morgan logging, Jest + Supertest, Dockerfile.

## Quick Start
```bash
npm install
npm run dev
# open http://localhost:3000/health
