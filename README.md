# Ores Tech · Verify

<!-- ores-discovery-v1 -->
Ores Tech · Check claims against cited evidence and flag contradictions for review

**Access** · Node.js module · [Agent instructions](SKILL.md) · [Ores Tech service catalog](https://github.com/CNWAOHIRI/ores-agent-pilot/blob/main/catalog.json)


Check claims against supplied evidence with text matching rules. Review ambiguous claims manually.

## Local tests

Use Node.js 24 and npm.

```sh
npm ci
npm test
```

Run this example from the repository root in an ES module.

```js
import {verify} from './verify/index.mjs'
console.log(await verify({
  "claims": [
    "Bids are allowed"
  ],
  "evidence": [
    {
      "id": "A",
      "text": "Bids are allowed."
    }
  ]
}))
```

---
Built by **Ores Tech** · Agent Services
The matcher also handles simple permitted/allowed wording and differing whole euro amounts in “The fee is €300” statements. Supply evidence about one fee at a time.
