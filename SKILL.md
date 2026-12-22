---
name: ores-verify
description: Check claims against cited evidence and flag contradictions for review. Use when this task is requested.
---

# Ores Tech · ores-verify

Supply claims and evidence with unique IDs. Return exact quotes and line numbers. Unsupported means insufficient matching evidence.

Use Node.js 24 from the repository root. Review the code and run npm ci and npm test before use. Adapt this ES module example to the requested input.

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

Source: https://github.com/CNWAOHIRI/ores-verify
