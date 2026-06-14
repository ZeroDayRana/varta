import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { verifyToken } from "@/lib/jwt";
import User from "@/models/User";

export async function GET(req) {
    try {
        await connectDB();

        const token = req.cookies.get("token")?.value;
        
        if (!token) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const decoded = verifyToken(token);

        const users = await User.find({
            _id: { $ne: decoded.userId }
        }).select("-password");

        return NextResponse.json({ users });

    } 
    catch (error) {
        return NextResponse.json(
            { message: "Error fetching users", error: error.message },
            { status: 500 }
        );
    }
}   