"use strict";
//Importar variables de entorno de la librería dotenv y exportarla junto con el puerto a usar para su uso en index.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.PORT = void 0;
require("dotenv/config");
exports.PORT = process.env.PORT || 3005;
