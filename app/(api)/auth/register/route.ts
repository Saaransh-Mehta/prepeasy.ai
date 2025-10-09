import { PrismaClient } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
import { uniqueNamesGenerator, adjectives, colors, animals } from 'unique-names-generator';


const prisma = new PrismaClient()
export async function POST(req:NextRequest){
    const {email , password , confirmPassword} = await req.json()
    //All fields reqired
    if(!email || !password || !confirmPassword){
        return NextResponse.json({message:"All fields are required"}, {status: 400})
    }
// validating email
    if(!email.includes('@')){
        return NextResponse.json({message:"Invalid email"}, {status: 400})
    }
// validation some password test means password must follow certain criteria
    if (password.length < 8) throw new Error("Password too short");
    if (!/[A-Z]/.test(password)) throw new Error("Missing uppercase letter");
    if (!/[a-z]/.test(password)) throw new Error("Missing lowercase letter");
    if (!/\d/.test(password)) throw new Error("Missing number");
    if (!/[@$!%*?&]/.test(password)) throw new Error("Missing special character");

// checking between password and confirm password
    if(password != confirmPassword){
        return NextResponse.json({message:"Password do not match"},{status:200})
    }

    // hashing password using bcryptjs for security purpose
    const hashedPassword = await bcryptjs.hash(password, 10);


// checking for exisitng user here
    const exisitngUser = await prisma.user.findUnique({
        where:{email}
    })

    if(exisitngUser){
        return NextResponse.json({message:"User already exists"}, {status: 400})
    }


    //creating unique usernames for the users so that they can remain anonymous to other devs
    const uniqueName = uniqueNamesGenerator({
        dictionaries: [adjectives, colors, animals],
        separator: "-",
        length: 3,
      });







// if everything is fine then create user using prisma client
    const newUser = await prisma.user.create({
        data:{
            name:uniqueName,
            email,
            password:hashedPassword
        }
    })
    return NextResponse.json({message:"User created successfully", user: newUser}, {status: 201})
}