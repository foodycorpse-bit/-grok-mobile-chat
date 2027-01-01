# Grok Mobile Chat

A mobile-friendly Next.js chat interface using the xAI API.

## Run locally

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Set the server-side environment variable `XAI_API_KEY` to an API key from the xAI Console.
4. Optionally set `XAI_MODEL`; the default is `grok-4.7`.
5. Run `npm run dev` and open the local address shown in the terminal.

## Deploy

Import this repository into a Next.js-compatible host such as Vercel. Add `XAI_API_KEY` in the project's server-side Environment Variables, then deploy.

Never put the API key in browser code, a `NEXT_PUBLIC_*` variable, or a committed file.

## Usage and billing

This app calls the official xAI API using your own API key. API availability, rate limits, and charges are governed by your xAI account; this does not bypass Grok's official limits or provide free/unlimited usage.