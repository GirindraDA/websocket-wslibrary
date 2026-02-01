# WebSocket Broadcast Console

A simple real-time messaging application using WebSockets that allows multiple clients to send and receive broadcast messages.

## Overview

This project demonstrates WebSocket communication in Node.js using the `ws` library. It includes:
- **Server**: A WebSocket server that listens on port 8080 and broadcasts messages to all connected clients
- **Client**: An HTML/JavaScript interface for connecting to the server and sending/receiving messages

## Features

- Real-time bidirectional communication using WebSockets
- Server broadcasts all messages to connected clients
- Live message log display in the browser
- Connection status indicator

## Installation

```bash
npm install
```

## Usage

Start the development server:

```bash
npm run dev
```

Then open `index.html` in your browser and navigate to `http://localhost:8080` (or open the file locally).

## Technologies Used

- Node.js
- WebSocket (ws library)
- HTML5 & JavaScript
