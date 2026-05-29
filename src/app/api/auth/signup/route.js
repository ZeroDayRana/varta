import { connectDB } from "@/lib/db"
import { generateToken } from "@/lib/jwt";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        await connectDB();
        const body = await req.json();
        const { name, email, password } = body;

        // check existing user
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return NextResponse.json(
                { 
                    success: false,
                    message: "User already exists" },
                { status: 400 }
            );
        }

        // hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // create user
        const user = await User.create({
            name,
            email,
            password: hashedPassword
        });

        // generate token
        const token = generateToken({ userId: user._id, email: user.email });

        const response = NextResponse.json(
            { 
                success: true,
                message: "User created successfully" 
            },
            { status: 201 }
        );

        // set token in cookie
        response.cookies.set("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            maxAge: 24*60*60,
            sameSite: "strict",
            path: "/"
        });

        return response;
    }
    catch (err) {
        return NextResponse.json(
            {
                success: false,
                message: "Signup failed",
                error: err.message,
            },
            { status: 500 }
        )
    }
}