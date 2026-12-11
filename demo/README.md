# Grassy — UI demo

A clickable look-and-feel demo. Nothing is real: no accounts, no blocking, no NFC. Timers and friends are mock data.

## Run it

```bash
cd demo
npm install        # first time only
npx expo start
```

- **On your phone:** install **Expo Go** from the App Store / Play Store, then scan the QR code in the terminal.
- **In a browser:** press `w` in the terminal.

## Try this path

Welcome → Get started → 6 onboarding steps → Home → tap the tag card (fake scan) → live session
→ Lawn tab → Groups → a group → You → ⚙️ Settings → "Preview block screen".
During a session, try "Emergency unlock" or "Tap tag to come back inside" to see the summary card.

Screens marked **v2** are planned for after the MVP.

## Where things live

- `src/app/` — every screen (Expo Router: one file = one screen)
- `src/components/` — Backdrop, Glass, Buddy (the grass character), tab bar
- `src/lib/theme.ts` — colors and fonts · `src/lib/data.ts` — mock people and groups
