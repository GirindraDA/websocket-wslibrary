import { WebSocketServer, WebSocket } from "ws";

const wss = new WebSocketServer({ port: 8080 });

// Note on readyState values:
// 0: Connnecting
// 1: Open (The only state where you can safely .send())
// 2: Closing
// 3: Closed

// connection event
wss.on("connection", function connection(socket, request) {
  const ip = request.socket.remoteAddress;

  socket.on("message", (rawData) => {
    console.log({ rawData });
    const message = rawData.toString();
        
    wss.clients.forEach((client) => {
            if(client.readyState === WebSocket.OPEN){
                client.send(`Server Broadcast: ${message}`);
            }
        })
    });

    socket.on("error", (error) => {
        console.error(`Error on connection with ${ip}: ${error.message}`);
    });

    socket.on("close", () => {
        console.log(`Client disconnected: ${ip}`);
    });

});

console.log(`Web socket live on ws://localhost:8080`);