<!-- mcp-name: com.stitchingvoices/mcp -->

# Stitching Voices MCP server

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![MCP](https://img.shields.io/badge/Model_Context_Protocol-server-8A2BE2)](https://modelcontextprotocol.io)
[![Free key](https://img.shields.io/badge/key-free%2C%20email%20only-brightgreen)](https://stitchingvoices.com/#key)

Give your AI agent a story engine over what real people said on YouTube. It searches 137K videos (75K hours of talks, interviews, podcasts and lectures) for the moments where someone says the thing, cuts those moments into a story, and hands back one link that plays them in order.

- **Search by meaning or by name:** find the passage where a person makes a point, not just videos that mention the words.
- **Verbatim only:** every clip is a span of what was actually said, with its own times. A quote that was not said is refused.
- **One link:** `watch_url` plays the clips back to back from the original YouTube videos, with labels and subtitles. No download, no re-upload.
- **Your agent edits:** it plans the story, picks the moments and orders them. The tools give it the material and cut exactly what it chose.

Examples: [stitchingvoices.com/watch](https://stitchingvoices.com/watch)

## What you can ask

- *"Make a 3-minute story of the OpenAI board crisis, told by the people who were in the room."*
- *"Find where Kobe Bryant himself talks about practice, and cut the best three moments."*
- *"How have AI researchers changed their timelines since 2022? Use their own words, oldest first."*
- *"Index this lecture and pull the two minutes where the speaker explains the main result."*

## Connect

The hosted server is `https://stitchingvoices.com/mcp` (Streamable HTTP). Listing the tools needs no key; running one needs the header `X-API-Key: YOUR_KEY`. Get a free key with just an email at [stitchingvoices.com](https://stitchingvoices.com/#key).

**Claude Code**

```bash
claude mcp add --transport http stitchingvoices https://stitchingvoices.com/mcp \
  --header "X-API-Key: YOUR_KEY"
```

**Cursor, Windsurf, Cline and other clients**

```json
{
  "mcpServers": {
    "stitchingvoices": {
      "url": "https://stitchingvoices.com/mcp",
      "headers": { "X-API-Key": "YOUR_KEY" }
    }
  }
}
```

More clients (VS Code, Codex, Claude Desktop): [stitchingvoices.com/agents](https://stitchingvoices.com/agents).

### Clients that only run local servers

This repository is a stdio server that forwards to the hosted one. It has no logic of its own, so its tools are always the hosted server's. Requires Node 18+.

```json
{
  "mcpServers": {
    "stitchingvoices": {
      "command": "npx",
      "args": ["-y", "github:rozetyp/stitchingvoices-mcp"],
      "env": { "STITCHINGVOICES_KEY": "YOUR_KEY" }
    }
  }
}
```

## Tools (8)

| Tool | Returns |
|---|---|
| `timeline` | A word's life in the archive: when it was first said on camera, by whom, and how it spread month by month. |
| `discover` | A map of everything the archive holds on a subject, before searching: moments that name it plus those nearest in meaning, grouped into threads in time order, each with what would surprise someone who knows only the headline. |
| `search` | Moments where people said something, best first: the passage, its video, speaker's channel, date and times. Filter by title or channel words (to get a person's own voice) and by date. |
| `get_transcript` | A video's words between two times, so the agent can read around a hit before it cuts. |
| `get_video` | A video's title, channel, date, length and whether it is searchable yet. |
| `create_story` | Cuts the chosen clips, in order, into a story. Clips by start and end or by a verbatim quote, each with an optional label. Returns `watch_url` and the cut list. |
| `read_story` | The story as plain text: each clip's speaker, source, date and words, with what was said just before and after. For checking the edit. |
| `index_videos` | Adds YouTube videos (or a channel or playlist) to the index now, in seconds per video. |

## Limits

Free key, per UTC day: 300 searches, 20 discoveries, 1,000 reads, 30 stories, 200 indexed videos. A clip is at most 120 seconds; a story at most 50 clips and 20 minutes.

## The skill: how to make a good story

The tools find and cut; the judgment is the hard part. [`skills/stitching-voices`](skills/stitching-voices) is an
Agent Skill that teaches it: decide what the user wants out (a story, a supercut, the moment someone said something,
documentary research, a cut list), find wide and choose narrow, the traps every agent falls into (a host's teaser
instead of the moment, someone quoting the line, an unknown speaker, a clip that leans on something cut), and the
story shapes that work.

- **Claude Code:** copy `skills/stitching-voices` into `~/.claude/skills/`, or unzip
  [stitchingvoices.com/skill.zip](https://stitchingvoices.com/skill.zip) there.
- **Claude apps:** upload [the zip](https://stitchingvoices.com/skill.zip) under Settings, Capabilities, Skills.
- **Any other agent:** point it at [SKILL.md](https://stitchingvoices.com/static/skill/stitching-voices/SKILL.md)
  before the first story.

The server also sends a short version of it to every agent when it connects.

## Also

- For agents: [stitchingvoices.com/llms.txt](https://stitchingvoices.com/llms.txt)
- REST API: [stitchingvoices.com/docs](https://stitchingvoices.com/docs)
- Terms and takedowns: [stitchingvoices.com/legal](https://stitchingvoices.com/legal)
- Contact: hello@stitchingvoices.com

## License

MIT for this repository. Stitching Voices is independent and not affiliated with YouTube or Google. Videos play through YouTube's embedded player and belong to their owners.
