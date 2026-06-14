import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        await connectDB();

        const user = await getCurrentUser();

        return NextResponse.json(
            {
                success: true,
                message: "User data retrieved successfully",
                user: user
            },
            { status: 200 }
        );
    } 
    catch (err) {
        if (err.message === "Unauthorized") {
            return NextResponse.json(
                {
                    success: false,
                    message: "Unauthorized",
                },
                { status: 401 }
            );
        }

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