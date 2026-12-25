---
title: "How to Connect a Hardware Wallet to Cypher Box"
description: "How to connect COLDCARD Q, SeedSigner, Jade or Passport to a Cold Vault, sign a payment, order a device privately, and check its work with EntropyLab."
date: 2026-03-06
updated: 2026-12-24
kind: tutorial
cover: "./images/hardware-cover.png"
coverAlt: "Connect a hardware wallet to a Cold Vault in Cypher Box: the home screen with Unlock Cold Vault, and a payment shown as a QR code to sign"
tags: ["bitcoin","cold-storage","hardware-wallet","watch-only"]
---

If you already own a hardware wallet, you can watch it from a Cold Vault in Cypher Box. The app holds only your public key. It shows your balance, gives you addresses to receive on and prepares payments, but it can't spend. Your device keeps the private keys and approves every payment.

You don't have to buy a hardware wallet to use a Cold Vault. A spare Android phone in [Offline Seed-Signing mode](/offline-seed-signing-guide/) can do the signing instead.

This page is about compatibility and safety. It isn't a ranking, and it isn't advice to buy any of these devices.

## Which devices work

Cypher Box hands your device an unsigned payment (a PSBT) in one of two ways: as an animated QR code, or as a file you can move on a microSD card. Your device has to read one of the two. This guide covers four devices that sign by QR code:

- COLDCARD Q (a microSD card works too, but you don't need one)
- SeedSigner
- Blockstream Jade, in the models with a camera
- Foundation Passport (a microSD card works too)

A device that only takes payments over a cable or Bluetooth won't work here, because Cypher Box can't send it one to sign.

## Before you buy one

Already have a device? Go straight to [Connect your device](#connect-your-device).

If you're buying one, two risks start before it reaches your door: someone can tamper with the device, and someone can learn that you hold bitcoin. A spare phone lowers both, because nobody who sells or ships it knows what you'll use it for.

### Supply chain attacks

A device can be changed before you ever open the box: in a warehouse, at a reseller or in the post. This has happened. Hidden parts were found inside a hardware wallet sold through a reseller. They were built to read the recovery phrase during setup and send it out over a mobile network.

- **Buy from the maker's own shop.** A place on a list of approved resellers isn't a guarantee. Never buy a used device.
- **Check the packaging the way the maker describes.** A COLDCARD Q comes in a sealed bag with a number on it, and the device shows the same number when you first turn it on. If the two differ, don't use it. Wait for the green **GENUINE** light before you type a PIN.
- **Refuse a device that is already set up.** If it comes with a PIN or a recovery phrase, someone else has the keys.
- **Update the firmware before you make a seed.** Get it only from the maker's website, and check its signature.

Your own dice protect you from weak random numbers, but not from a hidden radio that reads the screen. Only multisig with devices from different makers covers that.

### Data breaches

A shop that sells you a hardware wallet learns your name, address, email and phone number, and so does the delivery company. Put together, those orders are a list of people who hold bitcoin and where they live. Several hardware wallet makers and their delivery partners have leaked lists like this, some of them in 2026. People on them get fake emails, fake letters and fake replacement devices.

### How to order one privately

- **Pay cash in person if you can.** Some makers sell at bitcoin conferences. You give no name and no address. Check the seal just as carefully.
- **Don't send it to your home.** Use a PO box, a parcel locker or a pickup point.
- **Use an email address you made for this order only.** Order as a guest, and leave the phone number empty if the shop allows it.
- **Pay with bitcoin if the shop takes it, but not from your savings.** Pay over Lightning or from a small separate capsule, so the shop can't see the rest of your coins. A card payment leaves the shop's name on your bank statement.
- **Ask the shop to delete your details** once the device has arrived and works.
- **Destroy the shipping label and the box**, and don't post a photo of your new device.
- **Expect fake messages anyway.** No maker will ask for your recovery phrase, or send you a replacement you didn't ask for.

## Connect your device

### 1. Open a Cold Vault

On the home screen, switch to **Cold Storage** and tap **Unlock Cold Vault**. Then tap **Explore Cold Storage** and **Connect Device**.

![Opening a Cold Vault in Cypher Box: on Cold Storage tap Unlock Cold Vault, then Explore Cold Storage, then Connect Device](./images/hardware-1-unlock-cold-vault.png)

### 2. Connect your own node before you add your key

**Do this before you add your key, because you can't undo it later.** Without your own node, Cypher Box asks a public server that someone else runs. As soon as you add your key, that server can see every address in this vault, its full history and its balance, along with your phone's internet address. It can't take your bitcoin, but it can tell that all these coins belong to one person. If you connect a node later, the server still knows what it has already seen.

1. Tap the yellow **Privacy-security measure - connect node (optional)** box.
2. Under **Electrum Server**, type your node's address and port. The port is usually 50001.
3. Tap **Save**. When you go back, the box is blue and says **Node connected**.

![Connecting your own node in Cypher Box: tap the yellow connect node box, enter your node's address and port and tap Save, then the box says Node connected and you can tap Scan, Paste or Import](./images/hardware-2-connect-node.png)

Your node needs an Electrum server, such as electrs or Fulcrum. Bitcoin Core on its own isn't enough. Your phone also has to be able to reach it, for example on the same Wi-Fi.

**No node yet?** You can tick **Ignore** and carry on, but this vault loses that privacy for good. If you plan to run a node soon, set it up first and add your key after that.

### 3. Scan, import or paste your public key (xpub or zpub)

Your public key lets Cypher Box watch your bitcoin, but not spend it. First show it on your device as a QR code (the steps for each device are below), or save it to a file. Then add it in Cypher Box in one of three ways:

- **Scan** the QR code on your device's screen. This is the easiest way.
- **Import** the file your device saved to a microSD card.
- **Paste** the key, if you copied it from the device's companion app.

Then check that the first address in Cypher Box matches the first address on your device.

**Scan or import if you can.** The QR code or file usually carries your device's fingerprint along with the key. A key pasted on its own leaves the fingerprint out, and some devices then refuse to sign.

**Use a Native SegWit account.** Its addresses start with **bc1q**. Its key starts with **zpub**, or with **xpub** when the account's details come in square brackets in front of it, like **\[a1b2c3d4/84h/0h/0h\]xpub...** Copy the whole line, brackets included. If you paste an xpub without them, Cypher Box looks for older addresses that start with 1, and your balance won't show.

**Never type or paste your 12 or 24 words here.** Cypher Box needs only the public key.

## Show the public key on your device

### COLDCARD Q

**Check how old your seed is first.** In July 2026 COLDCARD's maker announced a firmware bug that made new seeds easier to guess, and people lost bitcoin to it. On the Q, it affects seeds made on firmware older than 1.5.0Q. Updating the firmware doesn't repair a seed you already have, and neither does a passphrase. If yours may be affected, follow [the maker's migration guide](https://coldcard.com/security/migrate) and move your bitcoin to a new seed before you do anything else.

To connect it, choose **Advanced/Tools**, **Export Wallet** and **Key Expression**. Press ENTER, pick **Segwit P2WPKH**, then press the **QR** key to show the code.

Pick **Key Expression**, not **Sparrow** or **Generic JSON**. With those two, Cypher Box shows the right balance but misreads part of the export, so the COLDCARD can't sign your payments.

### SeedSigner

Load your seed, then choose **Export xpub**, **Single Sig** and **Native Segwit**. Keep the animated QR code, which is the default format.

### Blockstream Jade

Start Jade in QR mode, then choose **Options**, **Wallet** and **Export Xpub**. The default setting is already the right one: single-signature Native SegWit. [Blockstream's guide](https://help.blockstream.com/blockstream-jade/use-jade-air-gapped/add-jade-plus-to-an-air-gap-supported-app) shows each screen.

### Foundation Passport

Choose **Manage Account**, then **Connect Wallet**. Cypher Box isn't in the list, so pick **Sparrow**, then **Single-sig** and **QR Code**. [Foundation's guide](https://docs.foundation.xyz/passport/connect) shows each screen.

## Sign a payment by QR code

1. Open your Cold Vault and go to **Capsules**. Tick the capsules you want to spend and tap **Send**.
2. Paste the address you're paying, check the amount and the network fee, and tap **Next**. Cypher Box shows the unsigned payment as an animated QR code.
3. Pick the format above the code, then scan the code with your device. A COLDCARD Q needs **BBQr**: tap it first, then press the **QR** key on the COLDCARD. Other devices can start with **UR**, and if yours can't read it, try **BBQr**.
4. On the device's own screen, check the address, the amount and the fee. Then approve it. The device shows the signed payment as a QR code.
5. In Cypher Box, scroll down and tap the blue **Next** button. The small **Next** under the code only changes the picture. Then tap **Scan** and scan the code on your device.
6. Check the payment once more, and slide to send.

![Signing a payment by QR code in Cypher Box: choose BBQr for a COLDCARD Q and scan the code with the device, then tap Scan to read the signed payment, then Slide to Send](./images/hardware-3-sign.png)

**A COLDCARD Q doesn't need a microSD card for this.** It reads the payment with its camera and shows the signed one on its screen. There is one exception for now: if you spend more than about five capsules at once, Cypher Box can't read the code that the COLDCARD shows for a signed payment that big. For those, use a microSD card, or spend fewer capsules at a time.

### Sign with a microSD card instead

COLDCARD Q and Passport can also do this.

1. On the screen with the QR code, tap **Export** and save the file to the card. Most phones need a small card reader for this.
2. Put the card in your device. On a COLDCARD Q, choose **Ready To Sign**. Check the address, the amount and the fee on its screen, then approve.
3. Put the card back in the phone. In Cypher Box, tap **Next**, then **Import**, and pick the signed file. COLDCARD Q saves two, ending in **-signed.psbt** and **-final.txn**, and either one works.
4. Check the payment once more, and slide to send.

## Check the device's work with EntropyLab

[EntropyLab](https://entropylab.online) is a free, open-source Bitcoin calculator that runs in a single web page, without the internet. It was made separately from Cypher Box and from your device, so it can give you a second opinion on both.

Four rules keep this safe:

- **Run it on something that stays offline**, such as a spare phone in Airplane Mode or a computer that never goes online. Download the page on another computer, [verify your download](https://github.com/OogaBoogaX/entropylab/blob/rock/docs/Verify_Your_Download.md), and copy it over.
- **Never type your real dice rolls or recovery phrase into it.** Use a practice seed, as shown below.
- **Use it only to check.** EntropyLab calls itself experimental, so don't use it to make the wallet you'll keep your savings in.
- **Wipe it when you finish.** Tap the red power button, confirm with **End Session**, and close the tab.

### Check your addresses

1. Save your public key from the device to a microSD card. On a COLDCARD Q it's the same **Key Expression** export, saved to the card instead of shown as a QR code.
2. In EntropyLab, open **Keys** and choose **Seed phrase**. Paste only the part of the key that starts with **xpub** or **zpub**, without the square brackets in front of it.
3. Keep the script type on **Native SegWit** and tap **Derive Key**.
4. Compare the first receiving addresses with the ones on your device and in Cypher Box. All three must match.

A public key can't spend your bitcoin, but anyone who has it can see all your addresses and your balance. Treat it as private.

### Inspect a payment before and after you sign

1. In Cypher Box, tap **Export** on the screen with the QR code, and move the file to your offline device with a microSD card.
2. In EntropyLab, open **Txns**, then **PSBT Inspector**. Tap **Upload .psbt File** and **Inspect**. Check who gets paid, how much, the fee, and that the rest comes back to one of your own addresses.
3. After you sign, load the signed file the same way. Open **Check what the signer changed**, add the file you exported in step 1, and tap **Inspect** again. EntropyLab compares the two and shows its verdict at the top. The addresses and amounts must be the same as before.

### Check the dice rolls on a COLDCARD Q

Do this on a new COLDCARD Q, after you update it and before you make your real seed. It shows that the device turns your rolls into the right words.

1. On the COLDCARD, choose **New Seed Words**, **Advanced** and **12 Word Dice Roll**. Roll a real die 50 times, type in each roll, and write the rolls down. This is only for practice.
2. In EntropyLab, open **Keys** and choose **Dice rolls** and **12 words**. Under Dice roll options pick **Base 10 \[1-6\] / Hashed rolls**, and type the same rolls.
3. Both must show the same 12 words. Tap **Derive Key**, and check that the first addresses match the ones in the COLDCARD's **Address Explorer**.
4. Erase the practice seed: **Advanced/Tools**, **Danger Zone**, **Seed Functions**, **Destroy Seed**. Never send bitcoin to it.
5. Make your real seed with new rolls. Type them only into the COLDCARD, and don't write them down or keep them.

**12 Word Dice Roll** uses your dice and nothing else, so the seed is only as good as your rolls. Use a real die, and roll at least 50 times for 12 words or 99 times for 24. The normal **12 Words** and **24 Words** choices mix your rolls with the COLDCARD's own random numbers, so EntropyLab can't repeat them. For those, COLDCARD has [its own checking tool](https://coldcard.com/docs/verifying-dice-roll-math/).

## Before you move your savings

- **Start small.** Receive a small amount, then send it back out. Move the rest only after both have worked.
- **Trust the device's screen, not the phone's.** Malware on a phone can show you the wrong address. Compare every receiving address with the one on your device.
- **Use your own dice if your device allows it.** Your seed then doesn't depend only on the device's random numbers.
- **Write your recovery phrase on paper or metal.** Keep two copies in two different places. Never photograph it, type it into a website or share it with anyone.
- **For larger savings, consider multisig.** In an app such as Sparrow or Nunchuk you can require keys from devices by different makers, so one bad device can't move your bitcoin.
