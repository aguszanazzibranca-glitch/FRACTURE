# FRACTURE Online — starter prototype

This is a small browser + WebSocket multiplayer foundation, not the complete game yet.

## Run locally
1. Install Node.js (18+).
2. In this folder run `npm install`
3. Run `npm start`
4. Open http://localhost:3000 in a browser. Other players on the same network can connect using your computer's local address and port 3000.

## Deploy
- Push this folder to a GitHub repository.
- Create a **Web Service** on Render connected to that repository.
- Render build command: `npm install`
- Render start command: `npm start`
- Use the Render URL to connect and share.

## Prototype features
- Up to 8 concurrent WebSocket players
- Server-managed player positions
- Shared enemy state
- Basic attack and gravity damage messages

This is only a networking/gameplay foundation. It does not yet include the full campaign, 3D world, persistence, building/crafting, secure production-grade combat validation, or the other modes. Those need to be added in stages.
