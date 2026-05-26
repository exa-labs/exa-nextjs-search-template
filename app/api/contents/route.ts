import { NextResponse } from "next/server";
import type { ContentsOptions } from "exa-js";
import { getExaClient } from "../exa";

const contentsOptions = {
  text: {
    maxCharacters: 20000,
  },
} satisfies ContentsOptions;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getStringProperty(value: unknown, property: string) {
  if (!isRecord(value)) {
    return undefined;
  }

  const propertyValue = value[property];
  return typeof propertyValue === "string" ? propertyValue : undefined;
}

export async function POST(request: Request) {
  try {
    const payload: unknown = await request.json();
    const trimmedUrl = getStringProperty(payload, "url")?.trim();

    if (!trimmedUrl) {
      return NextResponse.json({ error: "Enter a URL to fetch contents." }, { status: 400 });
    }

    const exa = getExaClient();
    const response = await exa.getContents([trimmedUrl], contentsOptions);

    return NextResponse.json(response);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Exa contents request failed." },
      { status: 500 },
    );
  }
}
