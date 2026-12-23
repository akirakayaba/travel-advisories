# Travel Advisories

Browse travel alerts by country and bookmark the ones you care about.

## Features

- Refresh advisory data into MongoDB
- Search alerts
- Bookmark alerts

## Tech stack

React 19, Vite, Material UI, React Router, Node.js, Express 5, MongoDB

## Getting started

Set `DB_URI` in `server/.env`, then:

```bash
git clone https://github.com/akirakayaba/travel-advisories.git
cd travel-advisories
cd server
npm install
node --env-file=.env server.js
```

Client, in a second terminal:

```bash
cd client
npm install
npm run dev
```
