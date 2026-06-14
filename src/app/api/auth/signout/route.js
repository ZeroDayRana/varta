import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const response = NextResponse.json(
            { 
                success: true,
                message: "User signed out successfully" 
            },
            { status: 200 }
        );

        response.cookies.delete("token");

        return response;
    } 
    catch (err) {
        return NextResponse.json(
            {
                success: false,
                message: "Signout failed",
                error: err.message,
            },
            { status: 500 }
        );
    }
}