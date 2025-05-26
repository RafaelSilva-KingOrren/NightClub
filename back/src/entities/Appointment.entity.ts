import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn,  } from "typeorm";
import { Status } from "../interfaces/AppointmentsInterface";
import { User } from "./User.entity";




@Entity("appointments")
export class Appointment {

    @PrimaryGeneratedColumn()
    id: number
    @Column({type:"date", nullable:false})
    date: Date
    @Column({type:"varchar", nullable:false, length:5})
    time: string
    @Column({type:"varchar", nullable:false, length:10, default: Status.active})
    status: Status

    @ManyToOne(() => User, user => user.appointments, {nullable:false})
    @JoinColumn()
    user:User

    @CreateDateColumn()
    createdAt?: Date
    @UpdateDateColumn()
    updatedAt?: Date    

}