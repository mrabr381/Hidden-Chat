# Hidden Chat — Emoji Secret Message Encoder & Decoder

Hide an encrypted secret message inside a normal emoji or sentence, and decode
it back with the password. Anyone who sees the message only sees the cover
text — the secret rides inside it as invisible zero-width characters.

**Try the full app:** https://get-hidden-chat.netlify.app/

## How it works

1. **Encode** — type your secret message, set a password, pick a cover emoji
   or sentence, and press **Hide message**. You get a normal-looking text with
   your secret hidden inside it. Copy it and send it anywhere.
2. **Decode** — paste the text you received, enter the password, and press
   **Reveal message**.

Under the hood:

- Your message is encrypted with **AES-256-GCM**. The key is derived from your
  password with **PBKDF2-SHA256 (210,000 iterations)**, a random 16-byte salt
  and a random 12-byte IV per message.
- The encrypted packet is written as invisible zero-width characters
  (U+200D / U+200C) appended to the cover text.
- Everything runs **entirely in your browser**. No server, no account, no
  upload — the page makes no network calls.

Honest limits:

- **No password = encoding, not encryption.** Anyone with this page can decode
  a no-password message. Always set a password for anything private, and share
  the password separately — never in the same chat as the carrier text.
- Some chat apps strip invisible characters when sending. If a message fails
  to decode, the carrier text was probably altered on the way.

## Run it locally

No build step, no dependencies. Clone the repo and open `index.html` in any
modern browser:

```bash
git clone https://github.com/mrabr381/Hidden-Chat.git
cd Hidden-Chat
# open index.html in your browser
```

## License

Non-Commercial Personal & Educational Use License — see [LICENSE](LICENSE).

---

By Muhammad AbuBakar Azam — maker of Toolenix (toolenix.com), free
privacy-first browser tools that run entirely on your device.
