import { NextResponse } from "next/server";
import { getExaClient } from "../exa";

type DeepRequest = {
  query?: string;
};

export async function POST(request: Request) {
  try {
    const { query } = (await request.json()) as DeepRequest;
    const trimmedQuery = query?.trim();

    if (!trimmedQuery) {
      return NextResponse.json({ error: "Enter a query for a deep answer." }, { status: 400 });
    }

    const exa = getExaClient();
    const response = await exa.search(trimmedQuery, {
      type: "deep",
      outputSchema: {
        type: "text",
        description:
          "Return a concise, cited answer in plain text. Include key facts and note uncertainty.",
      },
    });

    return NextResponse.json(response);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Exa deep search failed." },
      { status: 500 },
    );
  }
}
