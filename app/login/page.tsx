"use client"

import React, { useState } from 'react'
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function LoginPage() {
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);
    const email = (data.get("email") || "").toString().trim();
    const password = (data.get("password") || "").toString().trim();

    if (!email || !password) {
      alert("Please enter email and password.");
      return;
    }

    const { error } = await authClient.signIn.email({ email, password });

    if (error) {
    alert(error.message);
    return;
    }

    router.push("/");
  }

  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans bg-black gap-5 pt-5 pb-5">
        <Card className="w-full max-w-sm">
            <CardContent>
                <form onSubmit={handleSubmit} className="flex gap-5 justify-between flex-col">
                    <h1 className="text-white text-2xl">Login</h1>
                    <Input name="email" type="email" placeholder="Email" autoComplete="email" />
                    <Input name="password" type="password" placeholder="Password" autoComplete="current-password" />
                    <Button type="submit" className="hover: cursor-pointer">Login</Button>
                </form>
            </CardContent>
        </Card>
    </div>
  );
}
