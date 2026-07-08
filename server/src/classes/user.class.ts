
import { IUser } from "../interfaces/user.int";
import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class UsersClass implements IUser {
    
    @PrimaryGeneratedColumn()
    public id: number;
    
    @Column()
    public name: string;
    
    @Column()
    public email: string;
    
    @Column()
    public password: string;


    constructor(id: number, name: string, email: string, password: string)
    {
        this.id = id
        this.name = name
        this.email = email
        this.password = password
    }

}