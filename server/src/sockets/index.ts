import { Server } from "socket.io";

export const initSockets = (server: any) => {
  const io = new Server(server, { cors: { origin: "*" } });
  io.on("connection", (socket) => {
    console.log("User connected");
  });
};
