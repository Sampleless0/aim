# aim

YAI submission

> **Ask for quiet without anyone knowing it was you.**

An AI agent for HDB blocks. Before a festive night, neighbours privately say what they need in one line. The agent keeps only the choice, such as "Quiet from 9pm", works out one fair plan for the block, and sends every home the same message.

**Status:** working demo. Live AI is not connected yet, so simple word rules read the messages for now. All homes and messages in the demo are fictional.

## Run the demo

You need [Node.js](https://nodejs.org) 20 or newer. There is nothing to install.

```
cd yai-prototypes
node server.mjs
```

Open http://localhost:8790 in Chrome or Edge.

## What's here

| Path | What it is |
|---|---|
| [yai-prototypes](yai-prototypes/README.md) | Both demos, their tests and how they work |
| [Quiet-Block-Concept.md](Quiet-Block-Concept.md) | Main idea: the quiet block agent |
| [Event-Agent-Concept.md](Event-Agent-Concept.md) | Backup idea: one spoken line becomes a full event draft |
| [Process-Log-Draft.md](Process-Log-Draft.md) | What we decided, what changed and what AI helped with |
| [reports](reports) and [research_notes](research_notes) | Research behind the ideas |
| `handoff.md` and `CheckIn-Brief-*` | Our first idea, now set aside |

## API key

No key is included. Never commit one. The [demo guide](yai-prototypes/README.md) explains how to set it on your own computer later.
