---
question: "What is Emergency Exit?"
order: 17
group: bark
---

**Emergency Exit**, in the Bark Vault settings, moves your whole Bark balance on-chain without the server's help. It suits larger amounts. For small amounts, a swap to Strike or CoinOS is cheaper.

- **Destination:** before it starts, you pick where the funds go: your Hot Vault, your Cold Vault or another Bitcoin address. You can't change it afterwards.
- **Timing:** it takes about a day, because the Bitcoin network enforces a waiting period of about 24 hours. Start it at least one day before your soonest capsule expires, and open the app after the wait to collect the funds. You can cancel it only until its transactions reach the Bitcoin network.
- **Exit fee reserve:** the miner fees don't come out of your Bark balance. They come from a separate on-chain fee wallet inside the Bark Vault. The app works out the reserve you need from your capsules, and keeps Emergency Exit locked until you fund it and the deposit confirms. You can fund it from your Hot Vault, your Cold Vault, Strike or CoinOS, by sending sats to its address, or by converting part of your Bark balance (this needs the server, so do it ahead of time). Fees you don't spend stay yours, and you can send them back to your Hot Vault. If fees rise and the reserve runs short, the exit pauses until you top it up.
