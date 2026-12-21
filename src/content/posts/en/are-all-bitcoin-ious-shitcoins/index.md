---
title: "What Are Bitcoin IOUs? Are They All Bad?"
description: "Lightning balances, ecash and other Bitcoin IOUs help new users start small. Which ones are a stepping stone to self-custody, and which are just shitcoins?"
date: 2025-04-14
updated: 2026-09-19
kind: article
cover: "./images/screenshot-2025-04-13-at-1.34.34-am.png"
coverAlt: "What Are Bitcoin IOUs? Are They All Bad?"
tags: ["bitcoin","crypto","custody","cypher","ecash","fees","lightning","liquid","tokens","web3"]
---

![](./images/lh7-rt-googleusercontent-com-dee5e9d246.png)

**1M sat Bitcoin IOU issued by Verify me Bro Federation**  
As Bitcoin adoption grows, the base layer is becoming increasingly expensive. Block space is scarce, and fees are always expected to rise. For many people, especially new users, onboarding directly into self-custodial, onchain Bitcoin is simply out of reach. You can’t receive $5 worth of Bitcoin, then send it to someone and pay $3 in fees, and still call that an economic transaction. 

At the same time, new users still want to experience the full potential of Bitcoin, both as a Lightning-fast medium of exchange and as a resilient trustless store of value.

A more practical solution is to receive or buy Bitcoin-backed tokens issued by a reliable custodian (preferably private) convertible to real Bitcoin at an economic-counterparty-risk threshold. These tokens come in many forms: centralized account balances, bearer Chaumian eCash tokens, Lightning and sidechain federations, or tokenized Bitcoin on altcoin chains. TradFi tokens like ETFs for example, track the price of Bitcoin and can be exchanged with fiat but don’t allow you to withdraw to self-custody.

###### Which leads to the obvious (and very valid) question:

## Are All Bitcoin Tokens Shitcoins? 

What is a Bitcoin I-Owe-You Token exactly?

A Bitcoin IOU is any off-chain representation of Bitcoin. It’s not a UTXO you control with your keys. It’s a promise. Not your keys, not your Bitcoin. An IOU is like a Bitcoin in a Schrödinger’s cat: it may or may not exist until you initiate a withdrawal to your self-custodial vault and pay actual mainnet fees. Only then do you gain certainty about whether it truly exists 🐈

Even though they are not Bitcoin, these tokens can differ from each other massively in how they work and what trust, security, or settlement assurances they give you. Some are closer to real Bitcoin than others. 

## **Some Are Definitely Shitcoins!**

 Let’s be honest .. some Bitcoin tokens are just garbage. If the token:

-   Can’t ever be redeemed for real Bitcoin
-   Can’t be moved freely between users (no Lightning)
-   Doesn’t offer privacy or auditability,

###### then you’re holding a Bitcoin-flavored fiat product, not Bitcoin.

Unlike a balance on a Bitcoin-Lightning exchange such as Strike, ETFs, for example, offer no onchain withdrawals. They lock you in fiat settlement systems and function more like stocks than digital money. WBTC on Ethereum may be programmable, but it can’t travel through Lightning to settle with other Bitcoin custodians cheaply or quickly.

###### So yes, some Bitcoin tokens are shitcoins.

###### But Some Are Genuinely Useful!

###### Custodian-issued Lightning tokens allow users to:

-   Pay and settle real Lightning invoices (HTLCs)
-   Move balances between custodians in seconds,
-   Escape one custodian if there’s a rumor of insolvency,
-   Eventually withdraw on-chain when the balance becomes large enough.

They’re global, fast, many are permissionless, interoperable, and redeemable. They help new users accumulate until they can afford full trustless self-custody. That’s not shitcoin. That’s a stepping stone, a fun way to introduce newcomers to Bitcoin and progressive custody.

Open-source lightning custodian applications like Coinos and Blink offer a solid Bitcoin experience for newbies, plebs, and merchants. Coinos can also be accessed through the newly-released [Cypher Box](https://play.google.com/store/apps/datasafety?id=io.cypherbox.btc) wallet, and funds can be withdrawn with a click of a button to hot storage, and then another button to consolidate multiple UTXO coins into cold storage.

E-Cash mints (like Cashu or Fedimint) provide high privacy and bearer-style portability. While they’re harder to audit, they offer a valuable service in adversarial environments, and ongoing research into Proof-of-Liabilities, such as publishing mint and burn proofs with periodic key rotations, aims to improve transparency without sacrificing privacy.

###### Some are just reliable

L-BTC on the Liquid sidechain is one of the most fascinating ones. Because it’s not just an ordinary chain controlled by a multisig federation. It’s one that is interoperable (through noncustodial swaps) with the Lightning Network, the fastest most decentralised L2 network in crypto. Liquid is an auditable tamper-evident chain that allows you to run your own node and audit the total supply of L-BTC in comparison to the Amount of real Bitcoin that the federation holds on your behalf stored in their public Bitcoin address. It also supports confidential transactions and the ability to swap out to hot or cold storage. Supported wallets: Aqua, and Misty Breez. Blitz wallet can turn your Liquid IOUs to a noncustodial lightning channel at a 500K-sat threshold.  
  
**A few IOUs are hard to tell apart from real Bitcoin.**  
One new type is VTXOs, issued by an Ark Service Provider (ASP). Ark is an emerging Bitcoin scaling protocol. Many call it self-custodial because users can unilaterally broadcast an exit transaction and reclaim on-chain Bitcoin if the ASP vanishes. The catch: users must “refresh” their VTXOs about every 20 days or they expire and funds can be lost. Wallets such as Cypher Box’s [Bark Vault](https://cypherbox.io/how-to-use-your-bark-vault/), Noah, Arké, and Arkade have different refresh reminders and mechanisms but all of them cannot be left offline for very long periods, so pick one and learn how to use it before committing serious amounts. We think VTXOs are better described as “escapable custody” than “self-custody,” since you hold a claim on a shared UTXO the operator assembled and can reclaim if you miss the refresh.

## The Trade-offs: Censorship vs. Reliability

###### Bitcoin tokens also exist on a spectrum between censorship resistance and legal reliability:

ETFs and regulated exchanges are hard to rug without legal accountability, but easy to censor and confiscate. Also, regulation doesn’t always guarantee safety. FTX was regulated, but it still left users holding an IOU, after years of lawsuits and drama, they could finally redeem it, but not at Bitcoin’s current price 💀

Private mints or pseudonymous custodians offer privacy, but might disappear tomorrow. A marketplace of such custodians may reduce this risk substantially.

Certain custodians and federations might offer the best of both worlds.

## Escapeability

**What sets the better Bitcoin tokens apart is Escapeability**

Can you get out quickly, cheaply, and into real Bitcoin?

Lightning IOUs shine here where you can:

-   Send funds to another custodian (convert into a different IOU),
-   Swap out to self-custody via submarine swaps,
-   Redeem on-chain when the amount justifies the fee.
-   Unilaterally exit without the permission of the service provider if it becomes unreachable (Ark wallets only)

That’s not a shitcoin. That’s liquidity, portability, and optionality.

Tokens that are stuck in one ecosystem (or redeemable only for fiat) are brittle. They can’t be used to flee collapsing systems, protect privacy, or help you progress to full sovereignty.

So… Are All Bitcoin Tokens Shitcoins?

No. Some are just wrappers for Bitcoin exposure, with no path to freedom. Some are speculative instruments, unable to settle or transact with anyone. But others, especially Lightning-compatible ones and auditable federated systems, are part of Bitcoin’s circular economy.

In a high-fee world, most new users will have to onboard and accumulate off-chain first. The key is to understand:

-   What kind of token are you sending to your newbie friend,
-   And how easy can your friend spend and exit? What networks does it support?
-   Provide them with a subjective threshold range to confidently hold this token (e.g., 500,000 to 2 million sats), beyond which they should consider upgrading to a more secure custody solution.
-   Advise them to diversify by holding tokens issued by different entities and creating multiple Lightning accounts to spread counterparty risk.

**The best Bitcoin tokens help people progress toward self-custody. The worst trap them in walled gardens.**

So no, not all Bitcoin IOUs are shitcoins. But every IOU demands scrutiny. That’s why I believe the first step in teaching Bitcoin shouldn’t be handing someone a cold or even a hot wallet. It should be helping them understand the different types of custodians, how to assess their reputation, and preparing them to transition to self-custody once they’ve built up enough of a balance. Because real Bitcoin is the goal, and everything else is just the road there.

## Wait… is this the future we want for Bitcoin… centralized custodians? 

What if Bitcoin ends up centralizing, just like gold did? 

Over time, gold left the hands of the public and became the domain of giant banks and clearing houses, which eventually stopped holding and redeeming physical gold altogether. Today, only central banks settle in real assets, while everyone else is exposed to layers of IOUs and compounded counterparty risk that grows with every intermediary. But Bitcoin is different. Bitcoin custodians can still hold and settle actual BTC instantly. They operate as sovereign verifiable entities on the Bitcoin-Lightning Network, minting and burning large volumes of IOUs globally at ultra-high frequency. Unlike the fiat system, where trust in layers is unavoidable, Bitcoin users retain the power to exit, one transaction away from full self-custody. 

So while it’s crucial to keep advancing self-custodial solutions, we shouldn’t be quick to trash custodians who actually offer reliable services. They’re not the enemy, they’re often the gateway that helps people dip their toes into Bitcoin before they’re ready to swim on their own, and we need more of them.

*Author: Basem Alasi* [*@Bamskki*](https://x.com/bamskki) *is a systems engineer and Bitcoin educator. Founder of* [*Cypher Box*](https://cypherbox.io)*, an open-source Lightning wallet, and* [*B21 Arabic*](https://bitcoin21.io)*, a Bitcoin educational platform for Arabic-speaking communities.*
