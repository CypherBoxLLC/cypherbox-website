---
question: "Should I connect my own Bitcoin node, and when?"
order: 24
group: privacy
home: true
---

It's optional, and it's about privacy, not safety: your funds are safe either way. By default, Cypher Box looks up your vault balances on a public Electrum server, which can see your addresses, history and balance. With your own node, nobody else learns them.

Connect it before you create or import your vaults, and above all before you connect your hardware wallet. As soon as you add a vault, the app asks the server about its addresses, and a server that has seen them can't forget them.

The easiest way is a plug-and-play node such as [Umbrel](https://umbrel.com) or [Start9](https://start9.com). Install its Electrum server app (Electrs or Fulcrum), then enter the server's address and port in Cypher Box under **Settings > Network**. Your phone needs to reach the node, for example on your home Wi-Fi.
