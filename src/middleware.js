import { NextResponse } from "next/server";

export function middleware(req) {
    const token = req.cookies.get("token");
    const { pathname } = req.nextUrl;

    // 1. Not logged in → redirect
    if (pathname.startsWith("/dashboard")) {
        if (!token) {
            return NextResponse.redirect(new URL("/signin", req.url))
        }
    }


    return NextResponse.next();

};
export const config = {
    matcher: ["/dashboard"]
};