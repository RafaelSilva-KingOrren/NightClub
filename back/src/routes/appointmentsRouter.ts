import { Request, Response, Router } from "express";
import { AppointmentRegisterDTO } from "../dtos/appointmentsDTO";
import { getAppointmentsController, getAppointmentsByIdController, registerAppointmentsController, cancelStatusAppointmentsController } from "../controllers/appointmentsController";

const   appointmentsRouter: Router = Router();

appointmentsRouter.get("/", (req: Request, res: Response) => getAppointmentsController(req, res));
appointmentsRouter.get("/:id", (req: Request<{ id:string }>, res: Response) => getAppointmentsByIdController(req, res));
appointmentsRouter.post("/schedule", (req: Request< unknown, unknown, AppointmentRegisterDTO >, res: Response) => registerAppointmentsController(req, res));
appointmentsRouter.put("/cancel/:id", (req: Request<{ id:string }>, res: Response) => cancelStatusAppointmentsController(req, res));




export default appointmentsRouter 