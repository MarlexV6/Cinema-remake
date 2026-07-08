import { IUser } from "../interfaces/user.int";
export declare class UsersClass implements IUser {
    id: number;
    name: string;
    email: string;
    password: string;
    constructor(id: number, name: string, email: string, password: string);
}
