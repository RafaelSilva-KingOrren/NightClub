"use strict";
//Importamos de la librería "@types/express" la función/Interfaz(como un constructor): "Router" para crear las rutas y a su vez exportamos nuestro router definido. (línea 5 y 9)    
//Creamos una constante donde guardaremos nuestras rutas en este caso la ruta principal "router" (línea 8)
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const router = (0, express_1.Router)();
exports.default = router;
