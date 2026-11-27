import { auth } from "@/lib/auth"; // path to your Better Auth server instance

async function serverActions(email: string, password: string, name: string) {
    const response = await auth.api.signInEmail({
        body: {
            email,
            password
        },
        asResponse: true // returns a response object instead of data
    });
}

// import { auth } from "./auth"; // path to your Better Auth server instance
// import { headers } from "next/headers";

// const session = await auth.api.getSession({
//     headers: await headers() // you need to pass the headers object.
// })