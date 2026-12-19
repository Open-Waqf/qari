# Privacy

Last updated: 19 December 2026.

Qari Finder has no server, no account, no ads and no analytics.

## Sound

- The microphone is open only while you listen (10 seconds at most, less when the voice is clearly recognised), and
  closes when the app goes to the background.
- The sound is analysed on your device. It is never sent anywhere.
- The sound is not recorded and not saved. It is dropped when the answer is shown.
- One exception, which you must turn on yourself: the debug mode of the web app (opened by adding `?debug=1` to the
  address) keeps the last sound heard (10 seconds at most) in memory and shows a "Save what I heard" button. Pressing it saves that sound
  as a file on your own device. It is still never sent anywhere, and it is gone when you close the page.

## What is kept on your device

Only these settings, in the browser storage of your device:

- the language you chose,
- that you have seen the welcome screen,
- that you closed the "install app" message (so it does not come back for a week).

The list of reciters heard (names found and "Maybe" guesses) is kept in memory only and is gone when you close the app.

The app also keeps a copy of its own files (the pages, the voice model) on your device so that it works offline.

## What the app sends

Nothing. The app only downloads its own files from the site that hosts it.

## The website

The web app (https://qari.open-waqf.org) is published with GitHub Pages. Like every web host, GitHub receives the
technical data of each visit (such as your IP address) and may log it. See the
[GitHub privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).
We have no access to these logs.

The Android app holds all its files in the app package. It does not have the internet permission, so Android
itself stops it from sending or receiving anything. It also turns off Android backup and phone-to-phone transfer,
so its settings stay on your phone.

The "Privacy" and "Source code" links at the bottom of the app open this page and the code in your browser.

After a name, two buttons appear. They do nothing until you tap them:

- "Hear more" opens the reciter's page on mp3quran.net, a free Quran audio site, in your browser. From then on you
  are on that site, under its own privacy policy.
- "Share" opens your phone's share menu with the reciter's name and the address of this app. You choose the app
  and the person; Qari Finder sends nothing itself. A browser without a share menu copies the text instead.

## Contact

Questions: open an issue at https://github.com/Open-Waqf/qari/issues.
