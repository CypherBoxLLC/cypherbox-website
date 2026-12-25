---
question: "How much does Cypher Box charge in fees?"
order: 8
group: fees
home: true
---

Cypher Box takes no service fees. You pay only the fees of the networks and providers you use, and the app shows each fee before you confirm.

- **Strike:** a small network fee for Lightning payments. Withdrawing on the Bitcoin network is free if you can wait about 24 hours (a minimum amount applies), and faster withdrawals cost more. Trading costs 0.89% for most people and less at high volume, plus a small spread in the price.
- **CoinOS:** Lightning routing fees, and a 0.1% fee for on-chain swaps plus the Bitcoin network fee.
- **Bark Vault:** Second.tech runs the server and sets these fees.
  - **Receiving:** free, over Lightning or from another Bark wallet. The app then refreshes what you received. A Lightning payment arrives with 1 to 3 days left, so that refresh is free or 0.2%.
  - **Refreshing a capsule:** free in its last 2 days, 0.2% with 2 to 7 days left, 0.4% with 7 to 14 days left, and 0.5% with 14 days or more left.
  - **Sending over Lightning:** 0.2% to 0.5% of the amount, and at least 20 sats. The capsules you spend set the rate: 0.2% with less than 7 days left, and the same as a refresh with 7 days or more.
  - **Withdrawing on-chain:** the same 0.2% to 0.5%, plus the Bitcoin network fee.
  - **Sending to another Bark wallet:** free.
  - **Depositing on-chain:** only the Bitcoin network fee. It takes at least 50,000 sats to move a deposit into your Bark balance.
  - **Emergency Exit:** miner fees, paid from a separate reserve (see [What is Emergency Exit?](/faq/#emergency-exit)).
- **Swaps between Strike, CoinOS and the Bark Vault:** from the Bark Vault, the Lightning fee above. From Strike or CoinOS, a small routing fee.
- **Hot and Cold Vaults:** only the Bitcoin network fee, which you choose. It grows with the number of capsules you spend, so spending many small capsules costs more than spending one big one. See [capsules and coin control](/capsules/).

The providers set their own fees, and they can change. We checked Strike's and Second.tech's fees in December 2026. See the current [Strike fees](https://strike.me/support/what-are-the-trading-fees/) and [Bark fees](https://second.tech/pricing).
