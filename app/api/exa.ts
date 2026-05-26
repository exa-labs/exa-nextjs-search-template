import Exa from "exa-js";

export function getExaClient() {
  const apiKey = process.env.EXA_API_KEY;

  if (!apiKey) {
    throw new Error("Missing EXA_API_KEY. Add it to your Vercel project or local .env file.");
  }

  return new Exa(apiKey);
}
