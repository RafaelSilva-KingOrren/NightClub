"use strict";
//Importamos el servidor de ./server (línea 3) y el puerto de ./config/envs (línea 4) para que el servidor escuche en el puerto indicado.
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const server_1 = __importDefault(require("./server"));
const envs_1 = require("./config/envs");
server_1.default.listen(envs_1.PORT, () => {
    console.log(`Servidor escuchando en el PORT: ${envs_1.PORT}`);
});
