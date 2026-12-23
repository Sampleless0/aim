# aim

YAI submission

Our project is an AI agent for HDB blocks. It lets you ask for quiet before a festive night without your neighbours finding out it was you.

The idea came from my own block. During Chinese New Year one of my neighbours had a gathering that went on until around 2am, and I could still hear it while trying to sleep. I didn't say anything, because nobody in my block talks to each other. We don't even say hi in the lift. I think a lot of people in Singapore are in the same situation.

With our agent, you scan a poster in the lift and say one line, for example "my baby can't sleep, please keep it down after nine". It keeps "Quiet from 9pm" and drops the rest of what you said. Once enough homes have replied, it works out a plan for the whole block, including the people who are hosting, and everyone gets the same message.

This is still a demo. We have not connected the live AI yet, so for now simple word rules read the messages. All the homes in it are made up.

## How to run it

You need [Node.js](https://nodejs.org) version 20 or newer. Nothing else has to be installed.

```
cd yai-prototypes
node server.mjs
```

Then open http://localhost:8790 in Chrome or Edge.

## What is in this repo

- [Quiet-Block-Concept.md](Quiet-Block-Concept.md) explains the main idea.
- [Process-Log.md](Process-Log.md) shows how we got here, including what AI helped with.
- [Video-Script.md](Video-Script.md) is the script for our demo video.
- [yai-prototypes](yai-prototypes/README.md) has the code for both demos.
- [Event-Agent-Concept.md](Event-Agent-Concept.md) is our backup idea.
- [research_notes](research_notes/README.md) and [reports](reports) are research that Claude collected for us.
- `handoff.md` and the `CheckIn-Brief` files are from my first idea, which we are no longer doing.

There is no API key in this repo. When we connect the live AI, the key will stay on our own computer.
