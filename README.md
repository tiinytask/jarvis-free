# JARVIS Free (static edition)

This edition is designed to run without Replit, Node.js, an OpenAI API key, or paid AI hosting.

## What works
- Blue JARVIS-style interface
- Typed commands and browser speech input where Chrome supports it
- Spoken responses using the device/browser speech engine
- Date and reminder extraction for common phrases
- Confirmation before saving each reminder
- Reminders saved in this browser on this device
- Daily briefing from saved reminders
- Installable-style PWA shell and offline app files after first visit

## Important limitations
- This is a local rule-based assistant, not a generative AI model. It cannot answer arbitrary questions like ChatGPT.
- Speech recognition requires browser support and may require internet. Use typing if the microphone feature is unavailable.
- Reminders and spoken alerts are checked while the JARVIS page is open. Reliable alerts while the browser is closed or the tablet is locked require a separate push-notification service.
- Browser storage can be erased if site data is cleared. There is no automatic cloud sync or backup.
- Microphone input is only started when you tap the microphone button. The app does not continuously listen.

## Deploy free with Render Static Site
1. Create a free GitHub repository.
2. Upload the contents of this folder (the `public` folder's contents should be at the repository root, not inside another `public` folder).
3. In Render, choose **New +** -> **Static Site**.
4. Connect the GitHub repository.
5. Leave **Build Command** blank. Set **Publish Directory** to `.` (a single dot).
6. Deploy. Use the HTTPS URL Render provides.
7. Open the URL in Chrome on the Samsung tablet. Chrome menu -> **Add to Home screen** (or **Install app**, if shown).

No API key or paid AI service is used.
