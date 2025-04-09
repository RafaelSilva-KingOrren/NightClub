//Importamos de la librería "@types/express" la función/Interfaz(como un constructor): "Router" para crear las rutas y a su vez exportamos nuestro router definido. (línea 5 y 9)    
//Creamos una constante donde guardaremos nuestras rutas en este caso la ruta principal "router" (línea 8)


import { Router } from "express";   

const router: Router = Router();

export default router;
