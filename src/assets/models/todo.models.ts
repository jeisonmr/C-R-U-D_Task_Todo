import { v4 as uuidv4 } from 'uuid';

export class Todo {
    id: string;
    title: string;
    done: boolean;

    constructor(title:string, done:boolean = false){
        this.id = uuidv4();
        this.title = title;
        this.done = done;
    }
}