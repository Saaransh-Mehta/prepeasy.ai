import { NextResponse } from "next/server";

export async function POST(request:Request,response:Response){
    const { email, password } = await request.json();
    return new NextResponse(`${email} , ${password}`, { status: 200 });
}