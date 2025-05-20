//El propósito de este archivo(app o server) es armar el servidor para que se inicie o levante en el index.ts
//Al armar el servidor le importamos todas aquellas herramientas que la app o server va a usar incluyendo el mismo servidor de express, morgan, cors, (línea 8 a 10) y se las agregamos para que las use (línea 15 a 17)
//Se importa la constante router (línea 11) y se agrega para su uso en el servidor (línea 18)




import express, { Application } from "express";
import morgan from "morgan";
import cors from "cors";
import router from "./routes";

const server: Application = express();

server.use(express.json());
server.use(morgan("dev"));
server.use(cors());
server.use(router);

export default server