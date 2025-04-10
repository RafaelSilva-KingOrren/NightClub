//Importamos de la librería "@types/express" la función/Interfaz(como un constructor): "Router" para crear las rutas y a su vez exportamos nuestro router definido. (línea 6 y 21)    
//Importamos los controladores de ./controllers para que el enrutado haga su trabajo con ellos (línea 7, 14 en adelante)
//Creamos una constante donde guardaremos nuestras rutas en este caso las rutas de turnos "routerTurn" y lo exportamos. (línea 10 y 22)
//importamos los middlewares a usar (línea8)

import { Router } from "express";   
import { getAppointmentController, getIdAppointmentController, postNewAppointmentController, putAppointmentController } from "../controllers/turnsController";
import auth from "../middlewares/auth";

const routerTurn: Router = Router();

//Appointments
    //Obtener el listado de todos los turnos de todos los usuarios.
routerTurn.get("/appointments", auth, getAppointmentController);
    //Obtener el detalle de un turno específico.
routerTurn.get("/appointments/:id", getIdAppointmentController);
    //Agendar un nuevo turno.
routerTurn.post("/appointments/schedule", postNewAppointmentController);
    //Cambiar el estatus de un turno a “cancelled”.
routerTurn.put("/appointments/cancel", putAppointmentController);

export default routerTurn;