import { io } from "socket.io-client";

const socket = io("http://localhost:5001", {
  auth: {
    token: localStorage.getItem("token"),
  },
});