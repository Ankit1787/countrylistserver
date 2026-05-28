import { generateToken } from "../auth/auth.js";
import UserModel from "../models/user.model.js";
import {Request, Response } from "express"


export async function register(req:Request, res: Response):Promise<void> {
    try {
        const {email,password} =req.body;
        const existingUser = await UserModel.findOne({email});
        if(existingUser){
             res.status(400).json({message:"User already exists"});
             return;
        }
        const user = await UserModel.create({email,password});
        const token = generateToken(user);
        res.status(201).json({message:"User created successfully", token});

    } catch (error) {
        res.status(500).json({message:"Error creating user"});
    }
}

export async function login (req:Request, res:Response):Promise<void>{
   try {
      const {email,password} =req.body;
      const user = await UserModel.findOne({email});
      if(!user){
          res.status(400).json({message:"Invalid credentials"});
          return;
      }
      const isMatch = await user.comparePassword(password);
      if(!isMatch){
          res.status(400).json({message:"Invalid credentials"});
          return;
      }
      const token = generateToken(user);
      res.status(200).json({message:"Login successful", token});
      
   } catch (error) {
     res.status(500).json({message:"Error logging in"});
   }
}
