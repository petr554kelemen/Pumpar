# Pokyny pro AI asistenty (Claude / Codex / Gemini)

Projekt: Čerpací stanice – webová hra pro předškoláka (5 let).
Toto je jediný soubor pokynů; `CLAUDE.md` a `GEMINI.md` na něj jen odkazují.

## Na začátku práce
1. Přečti [README.md](README.md) (nahoře „🔒 Základy“, pak popis hry a rozhodnutí) a
   [Dev_notes.md](Dev_notes.md) (stav, další krok, plán, TODO, BUG, FIX, WISH). Vše v nich platí.
2. [HISTORIE.md](HISTORIE.md) **nečti celou**. Hledej v ní, jen když potřebuješ důvod dřívějšího rozhodnutí.
   Pokyny a stav v ní neplatí.

## Chráněné bloky PROJSYS a AI
- Blok ohraničují dva HTML komentáře: úvodní obsahuje štítek a číslo (např. PROJSYS P1 nebo AI A1), koncový
  totéž s lomítkem na začátku. Komentáře jsou v náhledu neviditelné, **text mezi nimi je viditelný a platný**.
- **PROJSYS** = stojí na něm celý projekt. **AI** = kontext, který se nesmí ztratit.
- Bez souhlasu uživatele blok neměň, nepřesouvej ani nemaž. Narazíš-li na rozpor, řekni to a zeptej se.
- Nový blok jen navrhni; označí se až po souhlasu.

## Po práci
- Aktualizuj Dev_notes.md: řádek do „Stav“ (datum, kdo, co), „Další krok“, zaškrtni hotové fáze/TODO,
  opravené chyby přesuň z BUG do FIX. Ostatní modely na tebe navazují jen přes tyto soubory.
- Trvalá rozhodnutí patří do README.md. Nepřepisuj je potichu – pokud s něčím nesouhlasíš, zeptej se uživatele.
- **Zastaralý text nemaž, přesuň** do HISTORIE.md s datem. Před přesunem z něj vytáhni vše, co stále platí.

## Kód a komunikace
- Kód je v **TypeScriptu**. Před commitem musí projít `npm run typecheck` a `npm test`.
- Komunikuj česky.
