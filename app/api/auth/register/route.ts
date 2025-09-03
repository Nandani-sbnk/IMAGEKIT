import {NextResponse} from "next/server"
import {connectToDB} from "@/lib/db";
import User, { IUser } from "@/app/models/User";
import bcrypt from "bcryptjs";
import { NextRequest } from "next/server";

export async function POST(request: NextRequest){
    try{
        const {email, password} = await request.json();

        //1step-validating the input fields
        if(!email || !password){
            return NextResponse.json({message: "Email and password are required"}, {status: 400})
        }

        //2-step -connecting to the database
        await connectToDB();
        //3 step-checking if the user already exists
        const existingUser = await User.findOne({email});
        if(existingUser){
            return NextResponse.json({message: "User already exists"}, {status: 400})
        }
        //4-step-creating a new user
        User.create({
            email,
            password
        })
        //5step-returning a success response
        return NextResponse.json({message: "User created successfully"}, {status: 201})
    }catch(err){
        console.log(err);
        return NextResponse.json({message: "Internal server error"}, {status: 500})
    }
}