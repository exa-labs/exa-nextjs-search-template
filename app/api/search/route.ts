import { NextResponse } from "next/server";
import { getExaClient } from "../exa";

const categories = [
  "",
  "company",
  "research paper",
  "news",
  "personal site",
  "financial report",
  "people",
] as const;

type Category = (typeof categories)[number];

type SearchRequest = {
  query?: string;
  numResults?: number;
  category?: Category;
};

export async function POST(request: Request) {
  try {
    const { query, numResults = 5, category = "" } = (await request.json()) as SearchRequest;
    const trimmedQuery = query?.trim();

    if (!trimmedQuery) {
      return NextResponse.json({ error: "Enter a query to search with Exa." }, { status: 400 });
    }

    if (!categories.includes(category)) {
      return NextResponse.json({ error: "Unsupported Exa category." }, { status: 400 });
    }

    const exa = getExaClient();
    const response = await exa.search(trimmedQuery, {
      type: "instant",
      numResults: Math.min(Math.max(Number(numResults) || 5, 1), 10),
      ...(category ? { category } : {}),
      contents: {
        highlights: true,
      },
    });

    return NextResponse.json(response);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Exa search failed." },
      { status: 500 },
    );
  }
}
