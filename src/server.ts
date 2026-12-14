import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverPromise: Promise<ServerEntry> | null = null;

function loadServer(): Promise<ServerEntry> {
  if (!serverPromise) {
    serverPromise = import("@tanstack/react-start/server-entry") as Promise<ServerEntry>;
  }
  return serverPromise;
}

function isH3SwallowedErrorBody(body: string): boolean {
  return (
    body.includes('"statusCode":500') &&
    body.includes('"statusMessage":"Internal Server Error"')
  );
}

function normalizeCatastrophicSsrResponse(response: Response): Response {
  if (response.status !== 500) {
    return response;
  }

  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("text/html") && !contentType.includes("application/json")) {
    return response;
  }

  return new Response(
    (async function* () {
      const body = await response.text();
      if (!isH3SwallowedErrorBody(body)) {
        yield new TextEncoder().encode(body);
        return;
      }

      yield new TextEncoder().encode(renderErrorPage(consumeLastCapturedError()));
    })(),
    {
      status: 500,
      headers: {
        "content-type": "text/html; charset=utf-8",
      },
    },
  );
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown): Promise<Response> {
    try {
      const server = await loadServer();
      const response = await server.fetch(request, env, ctx);
      return normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      return new Response(renderErrorPage(error), {
        status: 500,
        headers: {
          "content-type": "text/html; charset=utf-8",
        },
      });
    }
  },
};
