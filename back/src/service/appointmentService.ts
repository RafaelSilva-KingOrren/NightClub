import { AppointmentRegisterDTO } from "../dtos/AppointmentsDTO"
import { IAppointment, Status } from "../interfaces/AppointmentsInterface"
import { getUserByIdService } from "./userService"


const appointments: IAppointment[] = []

let identificador: number = 1

export const getAppointmentService = async (): Promise<IAppointment[]> => {
        return appointments
}

export const getAppointmentByIdService = async(id: number): Promise<IAppointment> => {
    const appointmentFound = appointments.find(appointment => appointment.id === id)
    if(!appointmentFound) throw Error (`El turno con id: ${id}, no existe o no fue encontrado`)
    return appointmentFound
}

export const registerAppointmentService = async (appointment: AppointmentRegisterDTO): Promise<IAppointment> => {
    const userFound = await getUserByIdService(appointment.userId)
    const appointmentFound = appointments.find(appointment => appointment.userId === appointment.userId && appointment.time === appointment.time && new Date (appointment.date).getTime() === new Date (appointment.date).getTime()) 
    if(appointmentFound) throw Error ("El turno ya existe")
    const newAppointment: IAppointment = {
        id: identificador++,
        date: appointment.date,
        time: appointment.time,
        status: Status.active,
        userId: userFound?.id || 0
    }
    appointments.push(newAppointment)
    return newAppointment
}

export const cancelAppointmentService = async (id: number): Promise<void> => {
    const appointmentFound = await getAppointmentByIdService(id)
    appointmentFound.status = Status.cancelled
}