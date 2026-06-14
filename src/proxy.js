import { NextResponse } from "next/server";

export function proxy(req) {
    const token = req.cookies.get("token");
    const pathname = req.nextUrl.pathname;

    if (!token && pathname.startsWith("/auth")) {
        return NextResponse.next();
    }

    if (!token) {
        return NextResponse.redirect(new URL("/auth", req.url));
    }

    return NextResponse.next();
};
export const config = {
    matcher: [
        "/",
        "/auth/:path*",
    ],
};