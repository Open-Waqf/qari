# Security

Qari Finder runs fully on your device. It has no server, no account and no analytics. The sound it hears is never
stored and never sent (see [PRIVACY.md](PRIVACY.md)).

So a security problem here is most likely one of these:

- The app or the website sends or keeps something it should not: sound, a result, anything that identifies you.
- A way to make the app run code or show content it should not, for example through the files it downloads once
  (the voice model, the voiceprints) or through its offline cache.
- A weakness in how the app is built and published: the GitHub Actions of this repository, the website deploy, the
  Android build.

## How to report a problem

Please do not open a public issue for a security problem. Use one of these two private ways:

- On GitHub: the "Report a vulnerability" button in the Security tab of this repository.
- By email: security@open-waqf.org

Say what you found, how to make it happen again, and on which device, browser and app version.

We aim to answer within 7 days. Once a fix is released, the problem is described in the release notes, with your
name if you wish.

## Which versions get fixes

Only the latest release, on the website and on Google Play.

## What is not a security problem

- A wrong name, or no name, for a reciter. That is accuracy: open a normal issue.
- Problems that need a phone or a browser that is already taken over (rooted phone, malware, a hostile browser
  extension).
- Flaws in the browser, in Android or in a library itself: please report them to their authors, and tell us so we
  update.
