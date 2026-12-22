# Privacy

Your notes are files in a folder you choose. Hunch has no account, no advertising and no analytics, and none of your notes are sent to us.

## In short

- Your notes, settings and search index stay on your device, and in any service you sync the folder with.
- Agents use Apple Intelligence on your device unless you choose another model.
- If you choose a model that isn't on your device, Hunch asks before an agent sends any notes to that company. You can change your mind in Settings.
- We don't sell your information, track you, or use your notes to train AI.

This policy covers the Hunch app for iPhone and Mac, and this website. Hunch is made by Matt Ayers. Effective 22 December 2026.

## What stays on your device

Hunch reads and writes the folders you open. It also keeps:

- **Settings and agent memory** in a hidden `.hunch` folder beside your notes. An agent's memory includes recent questions and answers, facts it has kept, and a log of the changes it made.
- **A search index** in the app's own storage. It's built from your notes, and Hunch can rebuild it.
- **App preferences**, such as which folders are open and which companies you've allowed.
- **Diagnostic messages** in your device's system log. These can include note titles and short pieces of text. Hunch doesn't send them anywhere.

If you keep your folder in iCloud Drive or another sync service, that service stores a copy under its own terms.

## When notes leave your device

This only happens if you choose a model for an agent that doesn't run on your device. What the agent reads to do its job is then sent to that company. This can include your question, its instructions and memory, and notes from any collection you have open.

| Model you choose | Who receives it |
|---|---|
| Apple Intelligence | Nobody. It runs on your device |
| Private Cloud Compute | Apple |
| Claude Code, Mac only | Anthropic |
| Codex, Mac only | OpenAI |
| Antigravity, Mac only | Google, and the provider of the model you pick in Antigravity |

**Private Cloud Compute.** Apple says what is sent is used only to answer the request, and isn't stored or available to Apple. Apple may collect limited information about a request, such as its approximate size, but not its content. See [Apple Intelligence and privacy](https://www.apple.com/legal/privacy/data/en/intelligence-engine/).

**Claude Code, Codex and Antigravity.** These are separate programs you install, and they use your own account. The company may keep what is sent, depending on your account and settings. Their policies apply: [Anthropic](https://www.anthropic.com/legal/privacy), [OpenAI](https://openai.com/policies/privacy-policy/) and [Google](https://policies.google.com/privacy).

We don't receive a copy in any of these cases.

## Your permission

From version 19.5.1, an agent can't send notes to a company until you allow it. Hunch asks for each company, for each collection, on each device. Your answer is kept on that device and isn't synced.

To take it back, open **Settings**, then **Agents**, choose the agent, and press **stop allowing** under "Runs on". Agents using that company stop straight away. This can't recall what was already sent.

Earlier versions show who receives your notes when you choose a model, but don't ask separately.

## HTML pages

HTML pages run offline. A trusted page can read and edit notes in all open collections, including collections you open later. Editing another note requires a click, tap or drop. Pages can’t access the network or browse your filesystem.

Hunch trusts pages you create through `/html` on this device and keeps that trust when you use `/html update` on an already trusted page. For pages from elsewhere, including another device, Hunch asks before granting access. External changes to the HTML require fresh approval. Older approvals cover just the paired note until you allow wider access. Choose **Revoke HTML page access** in the note menu to withdraw trust.

## Deleting your information

- **Notes:** delete the files in Finder or Files.
- **Settings and agent memory:** delete the hidden `.hunch` folder beside your notes. This also deletes your HTML pages.
- **The search index and preferences:** delete the app.
- **Anything an AI company keeps:** use your account with that company, or contact them.

## This website and email

This website has no analytics, advertising or tracking cookies. It's hosted by Vercel, which handles ordinary technical information, such as your IP address, to deliver the pages.

If you email us, we receive your address and whatever you write, and use them only to help you. Our email is provided by Google. Ask, and we'll delete your messages.

## Changes and questions

If this policy changes, the new version will be on this page with a new date. For questions or requests about your privacy, email [matt@hunch.tech](mailto:matt@hunch.tech).
