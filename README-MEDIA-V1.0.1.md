# Media V1.0.1 — Route wiring fix

Fix pentru situația în care proiectul local păstrează vechile pagini placeholder.

Înlocuiește explicit:
- `src/app/povesti/page.tsx`
- `src/app/desene/page.tsx`
- `src/app/muzica/page.tsx`

Astfel rutele folosesc componentele noi:
- `StoriesLibraryClient`
- `CartoonsLibraryClient`
- `MusicLibraryClient`
