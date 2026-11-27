"use client"

import { useEffect, useState } from "react"
import { authClient } from "@/lib/auth-client"
import { useRouter } from "next/navigation";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function Home() {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();

  async function signOut() {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/login"); // redirect to login page
        },
      },
    });
  }

  type Message = { id: number; content: string };

  const [messages, setMessages] = useState<Message[]>([]);
  const [update, setUpdate] = useState(false);

  async function getData() {
    const res = await fetch("/api/message");
    if (res.ok) {
      const json = await res.json();
      setMessages(json.content);
    }
  }

  useEffect(() => {
      getData();
  }, [update]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    const data = new FormData(form);

    const content = (data.get("content") || "").toString().trim();

    if (!content) {
      console.log("Content is required")
      return;
    }

    if(content.length > 50) {
      console.log("Content too long")
      return;
    }

    const res = await fetch("/api/message", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    });

    const result = await res.json();
    if (!res.ok) {
      console.log(result?.error || "Failed to send message");
      return;
    }
    setUpdate((current) => !current);
  }

  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans bg-black gap-5 pt-5 pb-5">
      <Card className="w-full max-w-sm">
        <CardContent className="flex flex-row justify-between items-center">
          <div>
            <h1>
              {isPending ? "Loading..." : session?.user.name ?? "Not signed in"}
            </h1>
            <h1>
              {isPending ? "Loading..." : session?.user.email ?? "Not signed in"}
            </h1>
          </div>
          <Button onClick={signOut} className="hover: cursor-pointer">Log Out</Button>
        </CardContent>
      </Card>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Starter Template</CardTitle>
          <CardDescription>
            Press Submit to add to database
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex gap-4">
            <Input id="content" name="content" placeholder="Type Something..." />
            <Button type="submit" className="hover: cursor-pointer">Submit</Button>
          </form>
        </CardContent>
      </Card>
      {messages.map((message) => (
        <Card key={message.id} className="w-full max-w-sm">
          <CardContent>{message.content}</CardContent>
        </Card>
      ))}
    </div>
  )
}
