import { NextResponse } from "next/server";
import { authClient } from "@/lib/auth-client";

export async function POST(request: Request, email: string, password: string, name: string) {

    const { error } = await authClient.signIn.email({
        email,
        password,
    });

    if (error) {
        return error
    }

    return NextResponse.json(
        { error: "Success" },
        { status: 200 }
    );
}