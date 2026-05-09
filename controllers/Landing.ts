import {type Request , type Response} from "express";

export async  function Landing(req : Request,res:Response){
    res.send("landing")
}