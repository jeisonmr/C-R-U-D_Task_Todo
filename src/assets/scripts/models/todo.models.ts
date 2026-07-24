import { v4 as uuid } from 'uuid';
export class Todo{
    
    public description:string;
    public id:string;
    public done:boolean;
    public createdAt:Date;

    /**
     * 
     * @param {string} description 
     */
    constructor(description:string){
        this.id = uuid();
        this.description = description;
        this.done = false;
        this.createdAt = new Date();
    }
}