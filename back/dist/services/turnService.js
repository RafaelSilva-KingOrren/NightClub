"use strict";
//Importamos la interface de ./interface que es nuestro constructor de usuarios. y a su vez importamos su data transfer object (línea 5 y 6)
//Creamos en una constante el arreglo de usuarios vacío que es donde almacenaremos por ahora los usuarios a falta de una base de datos. (línea 8) y una constante para el conteo de ids (línea 10)   
//Exportamos nuestras funciones de servicios para su uso en ./controllers (línea 12 en adelante)
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.putAppointmentService = exports.postNewAppointmentService = exports.getIdAppointmentService = exports.getAppointmentService = void 0;
const turnos = [];
let id = 1;
//Obtener el listado de todos los turnos de todos los usuarios.
const getAppointmentService = (id) => __awaiter(void 0, void 0, void 0, function* () {
});
exports.getAppointmentService = getAppointmentService;
//Obtener el detalle de un turno específico.
const getIdAppointmentService = (id) => __awaiter(void 0, void 0, void 0, function* () {
});
exports.getIdAppointmentService = getIdAppointmentService;
//Agendar un nuevo turno.
const postNewAppointmentService = (id) => __awaiter(void 0, void 0, void 0, function* () {
});
exports.postNewAppointmentService = postNewAppointmentService;
//Cambiar el estatus de un turno a “cancelled”.
const putAppointmentService = (id) => __awaiter(void 0, void 0, void 0, function* () {
});
exports.putAppointmentService = putAppointmentService;
