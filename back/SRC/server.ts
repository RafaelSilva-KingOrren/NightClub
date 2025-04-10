//Importar de la librería express para crear el servidor, guardarlo en una constante y después exportarlo para su uso en index.ts (línea 7, 13 y 21)
//Importar los diferentes routers de ./routes , ./turnroutes , ./userRoutes y ./credentialRouter para que el servidor los utilice. (línea (8 y 16) , (9 y 17) , (10 y 18) y (11 y 19)) 
//A su vez requerimos que el servidor pueda desestructurar las peticiones tipo post para que sean utilizables en formato .json (línea 15)



import express from "express";
import router from "./routes/routes";
import routerUser from "./routes/userRoutes";
import routerTurn from "./routes/turnRoutes";
import credentialUser from "./routes/credentialRouter";


const server = express();
server.use(express.json());
server.use(router);
server.use(routerTurn);
server.use(routerUser);
server.use(credentialUser);




export default server;