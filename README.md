About:

A simple nextjs starter template with a better-auth login system


Stack:

nextjs
better-auth
better-sqlite3
chadcn
tailwindcss


Getting started:

1. Clone the project from github: git clone https://github.com/oliver-strandvall/starter-template
2. Run npm install in the root folder
3. Create a .env file (see .env.example)
4. Run: npx auth@latest generate
5. Run: npx auth@latest migrate
6. Run: npm run dev 
7. Paste the code bellow into your browser console to create a user you can login as:

const response = await fetch("/api/auth/sign-up/email", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    name: "Demo User",
    email: "demo@example.com",
    password: "DemoPassword123",
  }),
});

console.log(response.status, await response.json());

Note: If anything doesent work check better-auths documentation: https://better-auth.com/docs/installation