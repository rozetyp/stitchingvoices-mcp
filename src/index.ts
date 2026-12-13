#!/usr/bin/env node
/**
 * Stitching Voices MCP server over stdio.
 *
 * Most clients should connect to the hosted server directly: https://stitchingvoices.com/mcp
 * (Streamable HTTP, header X-API-Key: YOUR_KEY). This package is for clients that only start
 * local (stdio) servers, and for directories that build and inspect a server from source.
 *
 * It holds no logic of its own: it connects to the hosted server and passes the tools through
 * unchanged, so it cannot drift from them. Listing tools works without a key; running one needs it.
 *
 * Environment:
 *   STITCHINGVOICES_KEY   API key (free at https://stitchingvoices.com/#key)
 *   STITCHINGVOICES_URL   optional, defaults to https://stitchingvoices.com/mcp
 */
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';

const VERSION = '1.0.0';
const URL_ = process.env.STITCHINGVOICES_URL || 'https://stitchingvoices.com/mcp';
const KEY = process.env.STITCHINGVOICES_KEY?.trim();

async function main() {
  const headers: Record<string, string> = { 'User-Agent': `stitchingvoices-mcp/${VERSION}` };
  if (KEY) headers['X-API-Key'] = KEY;

  const remote = new Client({ name: 'stitchingvoices-mcp', version: VERSION });
  await remote.connect(new StreamableHTTPClientTransport(new URL(URL_), { requestInit: { headers } }));

  const server = new Server(
    { name: 'stitchingvoices', version: VERSION },
    { capabilities: { tools: {} }, instructions: remote.getInstructions() },
  );
  server.setRequestHandler(ListToolsRequestSchema, (req) => remote.listTools(req.params));
  server.setRequestHandler(CallToolRequestSchema, (req) => remote.callTool(req.params));

  await server.connect(new StdioServerTransport());
  console.error(`Stitching Voices MCP ${VERSION} over stdio, forwarding to ${URL_}${KEY ? ' with a key' : ' without a key (tools list only)'}`);
}

main().catch((err) => {
  console.error('stitchingvoices-mcp failed to start:', err instanceof Error ? err.message : err);
  process.exit(1);
});
