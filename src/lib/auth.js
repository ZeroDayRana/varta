import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyToken } from "./jwt";
import User from "@/models/User";

export async function getCurrentUser() {
    const token = (await cookies()).get("token")?.value;

    if (!token) {
        throw new Error("Unauthorized");
    }

    const decoded = verifyToken(token);

    return User.findById(decoded.userId).select("-password");
}