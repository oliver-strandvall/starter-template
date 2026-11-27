import { betterAuth } from "better-auth";
import Database from "better-sqlite3";
import path from "path";

export const auth = betterAuth({
  database: new Database(path.join(process.cwd(), "index.db")),
  emailAndPassword: { 
    enabled: true, 
  }, 
  // socialProviders: { 
  //   github: { 
  //     clientId: process.env.GITHUB_CLIENT_ID as string, 
  //     clientSecret: process.env.GITHUB_CLIENT_SECRET as string, 
  //   }, 
  // }, 
});