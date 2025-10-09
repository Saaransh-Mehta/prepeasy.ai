import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import { serialize } from "cookie";

const prisma = new PrismaClient()
export async function POST(request:Request,response:Response){
    const { email, password } = await request.json();
    
    //validating email and password here
    if(!email || !password){
        return NextResponse.json({message:"Email and Password are required"}, {status:400})
    }

    if(!email.includes('@')){
        return NextResponse.json({message:"Invalid Email"}, {status:400})
    }

    const user = await prisma.user.findUnique({
        where:{email}
    })

    if(!user){
        return NextResponse.json({message:"User not found"}, {status:404})
    }

    const isPasswordCorrect = await bcryptjs.compare(user.password,password)
    if(!isPasswordCorrect){
        return NextResponse.json({message:"Invalid Credentials"}, {status:400})
    }

    const token = jwt.sign(
        { id: email },
        process.env.JWT_KEY as string,
        { expiresIn: '24h' }
    )

    const cookie = serialize('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 24 * 60 * 60,
        path: '/',
    });

    const res = NextResponse.json({ message: "Login successful" }, { status: 200 });
    res.headers.set('Set-Cookie', cookie);
    return res;
}