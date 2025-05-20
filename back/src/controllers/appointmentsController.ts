import { Request, Response } from "express";
import { AppointmentRegisterDTO } from "../dtos/appointmentsDTO";


export const getAppointmentsController = async (req: Request, res: Response): Promise<void> =>{

    try{
    //    await getUsersService()
       res.status(200).json({
           msg:"Obtener todos los turnos de los usuarios",
           data: [] 
        })
    }catch(error){
       res.status(500).json({
           msg: "ocurrio un error",
           error:error
        })
    }
}

export const getAppointmentsByIdController = async (req: Request<{ id:string }>, res: Response): Promise<void> =>{

    try{
    //    await getUsersService()
       res.status(200).json({
           msg:"Obtener el detalle de un turno especifico",
           data: req.params.id 
        })
    }catch(error){
       res.status(500).json({
           msg: "ocurrio un error",
           error:error
        })
    }
}

export const registerAppointmentsController = async (req: Request<unknown, unknown, AppointmentRegisterDTO>, res: Response): Promise<void> =>{

    try{
    //    await getUsersService()
       res.status(200).json({
           msg:"agendar un nuevo turno",
           data: req.body 
        })
    }catch(error){
       res.status(500).json({
           msg: "ocurrio un error",
           error:error
        })
    }
}

export const cancelStatusAppointmentsController = async (req: Request<{ id:string }>, res: Response): Promise<void> =>{

    try{
    //    await getUsersService()
       res.status(200).json({
           msg:"cambiar el estado del turno a cancelado el turno",
           data: req.params.id
        })
    }catch(error){
       res.status(500).json({
           msg: "ocurrio un error",
           error:error
        })
    }
}