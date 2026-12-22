# Project rules

- Wedding content (names, date, venue, events, story) lives in `src/lib/wedding.ts`; components read from it and never hard-code those values. Why: one place to customise.
- Colours, gradients and shadows are tokens in `src/index.css` exposed through `tailwind.config.ts`; components use the token classes only. Why: keeps the royal palette consistent.
- Background music is one hook (`src/hooks/use-ambient-music.ts`) that starts on load where the browser allows and otherwise on the first tap or key press; the opening gate waits for that tap. Why: browsers block sound before a visitor interacts.
- Decorative motion is CSS for particles (petals, sparkles) and framer-motion for reveals; everything must honour `prefers-reduced-motion`. Why: smooth on phones and accessible.
