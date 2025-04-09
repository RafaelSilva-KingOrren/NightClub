"use strict";
//Importar de la librería express para crear el servidor, guardarlo en una constante y después exportarlo para su uso en index.ts (línea 7, 13 y 21)
//Importar los diferentes routers de ./routes , ./turnroutes y ./userRoutes para que el servidor lo utilice. (línea (8 y 15) y (9 y 17) y (10 y 18)) 
//A su vez requerimos que el servidor pueda desestructurar las peticiones tipo post para que sean utilizables en formato .json (línea 14)
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const routes_1 = __importDefault(require("./routes/routes"));
const userRoutes_1 = __importDefault(require("./routes/userRoutes"));
const turnRoutes_1 = __importDefault(require("./routes/turnRoutes"));
const server = (0, express_1.default)();
server.use(express_1.default.json());
server.use(routes_1.default);
server.use(turnRoutes_1.default);
server.use(userRoutes_1.default);
exports.default = server;
