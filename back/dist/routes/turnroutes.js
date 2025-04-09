"use strict";
//Importamos de la librería "@types/express" la función/Interfaz(como un constructor): "Router" para crear las rutas y a su vez exportamos nuestro router definido. (línea 6 y 21)    
//Importamos los controladores de ./controllers para que el enrutado haga su trabajo con ellos (línea 7, 13 en adelante)
//Creamos una constante donde guardaremos nuestras rutas en este caso las rutas de turnos "routerTurn" (línea 9)
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const turnsController_1 = require("../controllers/turnsController");
const routerTurn = (0, express_1.Router)();
//Appointments
//Obtener el listado de todos los turnos de todos los usuarios.
routerTurn.get("/appointments", turnsController_1.getAppointmentController);
//Obtener el detalle de un turno específico.
routerTurn.get("/appointments/:id", turnsController_1.getIdAppointmentController);
//Agendar un nuevo turno.
routerTurn.post("/appointments/schedule", turnsController_1.postNewAppointmentController);
//Cambiar el estatus de un turno a “cancelled”.
routerTurn.put("/appointments/cancel", turnsController_1.putAppointmentController);
exports.default = routerTurn;
