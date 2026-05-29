import { connectDB } from "@/lib/db";
import { generateToken } from "@/lib/jwt";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        await connectDB();

        const { email, password } = await req.json();

        // validation
        if (!email || !password) {
            return NextResponse.json(
                { 
                    success: false,
                    message: "Email and password are required" 
                },
                { status: 400 }
            );
        }

        // find user
        const user = await User.findOne({ email });

        if (!user) {
            return NextResponse.json(
                { 
                    success: false,
                    message: "Invalid credentials" 
                },
                { status: 401 }
            );
        }

        // compare password
        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return NextResponse.json(
                { 
                    success: false,
                    message: "Invalid credentials" 
                },
                { status: 401 }
            );
        }

        // generate token
        const token = generateToken({ userId: user._id, email: user.email });


        const response = NextResponse.json(
            { 
                success: true,
                message: "User logged in successfully" 
            },
            { status: 200 }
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

    } catch (err) {
        return NextResponse.json(
            {
                success: false,
                message: "Signin failed",
                error: err.message,
            },
            { status: 500 }
        );
    }
}