import { NextResponse } from "next/server";
import { authClient } from "@/lib/auth-client"
import { getDb } from "@/lib/db";
import { cookies } from 'next/headers'

export async function POST(request: Request) {
  try {
    const { data: session } = authClient.useSession();
    const body = await request.json();
    const { content } = body || {};

    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    if (!content) {
      return NextResponse.json(
        { error: "Content is required" },
        { status: 400 }
      );
    }

    if(content.length > 50) {
      return NextResponse.json(
        { error: "Content too long" },
        { status: 400 }
      );
    }

    const db = getDb();
    const result = db
      .prepare(
        "INSERT INTO test (content) VALUES (?)"
      )
      .run(content);

    return NextResponse.json(
      { id: result.lastInsertRowid, content},
      { status: 201 }
    );
  } catch (err: unknown) {
    return NextResponse.json(
      { error: (err as Error)?.message || "Server error" },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const db = getDb();
    const content = db.prepare("SELECT * FROM test ORDER BY id DESC").all();

    return NextResponse.json(
    { content },
    { status: 200 }
  );
  
  } catch (err: unknown) {
    console.error(err);

    return NextResponse.json(
      { error: (err as Error)?.message || "Server error" },
      { status: 500 }
    );
  }
}