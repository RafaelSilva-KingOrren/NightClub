"use strict";
//Importamos el servidor de ./server (línea 5) y el puerto de ./config/envs (línea 6) para que el servidor escuche en el puerto indicado.
//Importamos reflect-metadata  de la librería reflect-metadata  para que funcione el ORM. (línea 7)
//Importamos la configuración de conexión de la base de datos ./config/appDataSource (línea 8) y listo tenemos a typeORM de intermediario entre el servidor(nuestra api) y la base de datos (postgres) (línea 11)
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const server_1 = __importDefault(require("./server"));
const envs_1 = require("./config/envs");
require("reflect-metadata");
const appDataSource_1 = require("./config/appDataSource");
appDataSource_1.AppDataSource.initialize()
    .then(res => {
    console.log("Conexión a la base de datos exitosa");
    server_1.default.listen(envs_1.PORT, () => {
        console.log(`Servidor escuchando en el PORT: ${envs_1.PORT}`);
    });
});
