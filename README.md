# ⛽ Čerpací stanice

Webová hra pro předškoláka (5 let): čerpací stanice, tankování, obchod a placení „tečkami“.
Nápady na rozšíření pochází od samotného hráče – hra má být jednoduchá, hlasitá, barevná, s velkými tlačítky.

Tento soubor popisuje **co hra je a jak je navržena**. Průběh práce, plán, TODO a chyby
jsou v [Dev_notes.md](Dev_notes.md).

## 🔒 Základy
Bloky **PROJSYS** (stojí na nich celý projekt) a **AI** (kontext, který se nesmí ztratit). Bez souhlasu uživatele
se nemění, nepřesouvají ani nemažou – pravidla v [AGENTS.md](AGENTS.md). Podrobnosti jsou v dalších sekcích.

<!-- PROJSYS P1 -->
- **P1 · Před commitem** projde `npm run typecheck` a `npm test`. Kódování výhradně UTF-8, konce řádků LF;
  nastavení z jiných projektů (CP1250) se nepřebírá.
<!-- /PROJSYS P1 -->

<!-- PROJSYS P2 -->
- **P2 · Kostra kódu:** služby (`src/services/`) nevolají Phaser, scény nevolají přímo hardware, spolu mluví přes
  sběrnici událostí. TypeScript `strict` + `erasableSyntaxOnly` (žádné `enum`, `namespace` ani vlastnosti
  v parametrech konstruktoru), importy s příponou `.ts`.
<!-- /PROJSYS P2 -->

<!-- PROJSYS P3 -->
- **P3 · Pevná plocha 1280 × 720** (FIT), hra není responzivní. Cíl je notebook.
<!-- /PROJSYS P3 -->

<!-- PROJSYS P4 -->
- **P4 · Nasazení:** push do `main` hru nasadí na GitHub Pages; ruční spuštění nasazení jen z `main`.
  Projekt **neleží v Dropboxu** (`AIWorkspace\projekty\Pumpar`); mezi PC se synchronizuje **jen přes GitHub**
  (na začátku práce `git pull`, na konci commit + `git push`). Mezipaměť Vite je v dočasné složce systému
  (`vite.config.ts`). Zdrojové nahrávky hlasu nejsou v gitu, leží v `Dropbox\Weby\Pumpar-zvuk` (README → Hlas).
<!-- /PROJSYS P4 -->

<!-- PROJSYS P5 -->
- **P5 · Tvar kódů** (závisí na něm vytištěné štítky): herní kód = písmeno kategorie + 3 číslice, bez diakritiky,
  bez X, Y, Z; SPZ = slabika + 2 číslice; `9xxx` = rodičovské povely; čárový kód z obalu (EAN-8, UPC-A, EAN-13 se
  správným kontrolním číslem) = `ean`. Seznam kategorií sem nepatří (dílna ✏️).
<!-- /PROJSYS P5 -->

<!-- PROJSYS P6 -->
- **P6 · Uložená data v prohlížeči:** klíče `pumpar.denik`, `pumpar.auta`, `pumpar.auta.verze`, `pumpar.kanystr`,
  `pumpar.vlastniZbozi`.
  Přejmenování nebo změna tvaru bez převodu smaže hráči data.
<!-- /PROJSYS P6 -->

<!-- PROJSYS P7 -->
- **P7 · Repozitář je veřejný:** žádné osobní údaje o hráči a rodině, ani původ slabik SPZ.
<!-- /PROJSYS P7 -->

<!-- PROJSYS P8 -->
- **P8 · Jeden soubor pokynů:** `AGENTS.md`. `CLAUDE.md` a `GEMINI.md` na něj jen odkazují.
<!-- /PROJSYS P8 -->

<!-- AI A1 -->
- **A1 · Hráč** (stav 2026-12): pět let, **nečte**, jednou nastavená pravidla striktně drží, logika mu jde.
  Úrovně s číslicemi a slovy jsou možný další růst.
<!-- /AI A1 -->

<!-- AI A2 -->
- **A2 · Pravidla jsou zákon:** nic provizorního před hráčem ve hře; nové pravidlo vzniká v dílně ✏️ a platí až
  po „orazítkování“ ✅; měnitelnost musí být v pravidlech od začátku; nápad nejdřív nanečisto.
<!-- /AI A2 -->

<!-- AI A3 -->
- **A3 · Bez textu:** text není nikdy jediný nositel informace. ❌ = chyba (neznámý kód, špatná karta, málo peněz,
  plný košík); druhé pípnutí už aktivní karty a 0 ⭐ jsou bez ❌. Slova hráče: **benzínka, benzinář, vlečka**.
<!-- /AI A3 -->

<!-- AI A4 -->
- **A4 · Finanční gramotnost:** karta není bezedná, drží zůstatek celý herní den. V obchodě se platí jednou kartou
  (největší má 20), u vzduchu lze doplatit další. Limit košíku je 30. Hra neobchází peníze (doplňování, dluh).
<!-- /AI A4 -->

<!-- AI A5 -->
- **A5 · Žádné *zboží* za 1 tečku** (šly by levně sbírat hvězdy). Kontrola kola a 1 litr benzínu za 1 tečku
  jsou záměr – stojí na nich nejvyšší odměna.
<!-- /AI A5 -->

<!-- AI A6 -->
- **A6 · Hlas jen tam, kde je to fajn:** žádné pokyny, nikdy nepočítá za hráče.
<!-- /AI A6 -->

<!-- AI A7 -->
- **A7 · Cílový notebook je slabý** (Intel HD 500, Linux, **Firefox**): hra běží na 30 snímků/s, hlídat výkon.
  Zkoušky na vývojovém PC běží v Chrome → zobrazení (i nové emoji) ověřit na notebooku hráče.
<!-- /AI A7 -->

## Spuštění (vývoj na Windows)
```
git pull           # vždy na začátku práce (synchronizace mezi PC jen přes GitHub)
npm install        # jednou po naklonování
npm run dev        # vývojový server s automatickým obnovováním (http://localhost:5173)
npm run typecheck  # kontrola typů (TypeScript) – totéž hlásí VS Code v panelu Problems
npm run build      # kontrola typů + sestavení do dist/
npm run preview    # náhled sestavené verze
npm test           # testy služeb (node:test spouští .ts přímo, bez prohlížeče)
```
Po každém `push` do `main` se hra sama nasadí na GitHub Pages (`.github/workflows/deploy.yml`):
https://petr554kelemen.github.io/Pumpar/.

## Soubory
- `index.html`, `src/main.ts` – vstup nové hry (Phaser 4, TypeScript).
- `src/services/` – služby bez závislosti na Phaseru:
  - `eventBus.ts` – sběrnice událostí; **všechny události a jejich data v rozhraní `GameEvents`**,
  - `codes.ts` – rozpoznání kódů (`parseCode` → `CodeInfo`, tabulka kategorií `CATEGORIES`),
  - `scanInput.ts` – vstup kódů z klávesnice / USB čtečky (převod CZ rozložení, ochrana proti dvojímu čtení),
  - `beep.ts` – jednoduché zvuky, `voice.ts` – hlasové fráze (`FRAZE`, nahrané MP3, fronta),
  - `pump.ts` (stojan), `air.ts` (vzduch), `lock.ts` (zámek benzínky), `den.ts` (herní den, odpočet směny),
  - `katalog.ts` (zboží: kód → výrobek, cena), `penezenka.ts` (peněžní karty a jejich zůstatky),
    `denik.ts` (deník směny – platby v obchodě a u vzduchu, localStorage), `ucet.ts` (nezaplacený benzín od stojanu),
    `vysledky.ts` (výsledková listina – pravidla ⭐ a ❤️, tabulka `PRAVIDLA_BODU`),
    `auta.ts` (auta se spotřebou – garáž, nádrže, `TABULKA_AUT`).
- `src/scenes/` – Phaser scény: `LockScene.ts` (zamčená benzínka, výchozí), `BankaScene.ts` (banka – aktivace karet na kolo),
  `StationScene.ts` (stojan), `ParkovisteScene.ts` (parkoviště 🅿️ – nádrže aut), `AirScene.ts` (vzduch), `ShopScene.ts` (obchod), `VysledkyScene.ts` (výsledková listina 🏆),
  `ScanTestScene.ts` („Pípni něco“ – test čtečky jen pro rodiče, **Ctrl+F2**), `UzaverkaScene.ts` (konec dne s listinou),
  `nav.ts` (přepínání scén ikonami vlevo nahoře + odpočet směny vpravo), `hodiny.ts` (kreslení hodin),
  `kartyPanel.ts` (peněžní karty na obrazovce – obchod, vzduch – a přehled zůstatků u stojanu),
  `terminal.ts` (číselná klávesnice dveří a platební terminál s PINem), `listina.ts` (kreslení listiny),
  `odmena.ts` (⭐ ❤️ letí po zaplacení k 🏆), `spz.ts` (SPZ jako tabulka).
- `tests/` – testy služeb (`npm test`).
- `tisk.html`, `src/tisk/` – stránka pro tisk visaček (jen pro rodiče); `layout.ts` = rozvržení listu (mm).
- `karty.html`, `src/tisk/karty.ts` – štítky na staré platební karty (sada karet s tečkami + služební karta).
- `public/` – soubory kopírované do buildu beze změny; `public/hlas/<klic>.mp3` = nahrané hlasové fráze.
- `hlas_test_vety.txt` – testovací věty pro výběr hlasu.
- `AGENTS.md` – pokyny pro AI asistenty (`CLAUDE.md` a `GEMINI.md` na něj odkazují).
- `HISTORIE.md` – starší záznamy, nejsou to pokyny.

## Pracovní dohody
- **Před commitem musí projít `npm run typecheck` a `npm test`.** Panel Problems ve VS Code má být čistý.
- **Kódování: výhradně UTF-8, konce řádků LF.** Vynuceno `.editorconfig`, `.vscode/settings.json`
  (bez automatického odhadu kódování) a `.gitattributes`. Uživatel má jiné projekty v CP1250 –
  nikdy nepřebírat jejich nastavení.
- **Grafika / rozložení scén:** když se řeší vzhled, uživatel si může vyžádat **JSON scény pro Phaser Editor**,
  aby viděl rozložení a názvy objektů a domluva o konkrétních blocích byla jednoznačná.
  - Herní objekty proto pojmenovávat **stejně v kódu i ve scéně** (`setName('pumpa')`, proměnná `this.pumpa`),
    česky bez diakritiky, krátce a výstižně.
  - Před prvním použitím ověřit, kterou verzi Phaseru podporuje aktuální Phaser Editor
    (projekt používá Phaser 4) a jaký formát `.scene` očekává.

## Cílový hráč
Předškolák (5 let) se základními znalostmi počtů, bez čtenářských dovedností:
- počítá vzestupně do 30, sčítá malá čísla, orientuje se v rozsahu,
- rozumí „menší / větší“, zatím hlavně v grafickém zobrazení,
- **nečte** – hra se musí obejít bez textu,
- zvládá jednoduché ovládání techniky (spárování telefonu, zapnutí Bluetooth),
- **stříhá běžnými nůžkami** (od 3 let, opatrně) → visačky si vystříhá sám; laminátor (horký) obsluhuje rodič,
- symbol **X / ❌ chápe jako „chyba“**.
- **striktně dodržuje jednou nastavená pravidla** – co jednou uvidí nebo dostane vytištěné, je pro něj
  zákon („tak to ten pán napsal“) a pozdější změny odmítá. Má-li návod, použije ho jako důkaz.
- **logika mu jde** – nová pravidla pochopí rychle (rychleji než dospělý); obtížnost nepodceňovat,
  složitější kombinace (barvy, ceny, doplácení) zvládne,
- **písmena ve slově:** hlásku na **začátku a na konci** slova určí správně, **uprostřed** je pro něj nejtěžší.
  Opisuje slova a v programu Speechtech si sám nechává číst písmena i slova.

## Zásady návrhu
- **Žádný text jako jediný nositel informace.** Vše má ikonu/emoji, barvu a zvuk; text je jen pro rodiče.
- **Herní den, ne skutečný čas.** Hodiny ve hře ukazují časy, které hráč zná: otevírá se v 6:00–8:00
  (po půlhodinách), zavírá ve 20:00 / 21:00. Směna = **odpočet 20 minut** skutečného času (výseč jako kuchyňská
  minutka) → hráč má tempo. Před koncem hlášení „pokladny se budou uzavírat“, pak konec dne; dál = nový den.
- **Hlas jen tam, kde je to fajn** (pár slavnostních a „skutečných“ chvil), žádné hlasové pokyny – viz Hlas.
- **Matematika skrytá ve hře** – každé počítání má být vidět jako pohyb teček, ne jako číslo:
  porovnávání (stačí karta?), rozsahy (předvolba, terč přesnosti), sčítání (cena roste po kolech),
  násobilka (kolo = 3 tečky → 3, 6, 9, 12), **odečítání**: tečky z karty viditelně odletí jedna po druhé
  k věci, kterou platí, a zbytek se vrátí do peněženky (ve staré verzi tečky jen mizely – nebylo to odečítání).
- **Finanční gramotnost** (cíl rodiče, 2026-11-22): nejde jen o hru – hráč se učí hospodařit. Karta má omezený
  zůstatek na celý den, co utratí jinde, chybí v obchodě; když nestačí, ubere zboží; benzín se musí zaplatit.
  Výsledková listina 🏆 oceňuje pokladního za dočerpání karet (viz Výsledková listina).
  Nová mechanika s penězi má tento cíl podporovat, ne obcházet (žádné bezedné karty, doplňování, dluh bez následků).
- **Kde jsou dvě cesty, platí obě.** Kódy ze čtečky jsou zábava, ale nemusí být všude povinné: např. dveře
  benzínky odemkne zadaný kód **nebo** pípnutá karta (karta = „PIN v kapse“). Hráč volí, co má po ruce.
- **Slova hráče, ne naše.** Ve frázích používat jeho pojmenování: **benzínka, benzinář** – „pumpa / pumpař“
  je pro něj něco jiného (pumpa stojí „hned vedle benzínky“). Název projektu „Pumpar“ je jen interní.
  Odtahovce říká **vlečka**.
  Nové pojmy ověřit s hráčem (viz Pravidla, bod 4).
- **Cíl navíc: naučit některá písmena.**
- **Čísla vždy dvakrát:** číslice + stejný počet teček (učí se poznávat číslice).
- **Rozsah do 30:** ceny, bankovky i útrata se drží do 30 teček.
- **Porovnání graficky:** „stačí peníze?“ = dva sloupce/řady teček vedle sebe, ne číslo.
- **Sčítání malých čísel:** vracení a součty po malých krocích, s animací přesouvání teček.
- **❌ = chyba** (neznámý kód, málo peněz).
- **Úrovně obtížnosti** pro růst: nejdřív jen tečky → tečky + číslice → později slova.
- Párování telefonu zvládne hráč sám (QR + ikony stavu: 📶 ✅ ❌).

### Pravidla jsou zákon
1. **Nic provizorního před hráčem – ve hře.** Pravidlem se věc stává, až když má **ve hře význam**
   (hra ji ukáže, pojmenuje, ocení). Kategorie, písmena, obrázky, slabiky SPZ, ceny i zvuky proto hráč
   ve hře uvidí až ve finální podobě; testovací obrazovky a nasazenou verzi nejdřív zkouší rodič.
   Samotný technický tisk bez významu (zkušební štítky, test čitelnosti) nevadí – hráč u něj může pomáhat.
2. **Hráč pravidla spoluvytváří – platí až po „orazítkování“.** Dokud se vymýšlí, je pravidlo v **dílně ✏️**
   a smí se měnit. Platným se stane, až ho hráč sám **orazítkuje ✅** (podpis/razítko na návodu). Teprve pak
   se tiskne. Pozdější změna = vrátit do dílny ✏️, upravit, znovu orazítkovat (nový návod s vyšším číslem).
   Pravidlo, které sám vytvořil a schválil, bude hájit.
3. **Měnitelnost je součástí pravidel od začátku.** Co se má měnit, musí to mít v pravidlech od prvního dne:
   - „Auta se dají přeparkovat“ (přiřazení SPZ → auto),
   - „Ceny ráno nastavuje vedoucí benzínky“ (příprava směny),
   - **obrázkový návod s číslem verze** („Návod 1“, „Návod 2“…) – změna = nový návod s vyšším číslem,
     který starý nahradí. Platí nejnovější návod.
4. **Nápad nejdřív vyzkoušet nanečisto, bez kódu.** Rodič zadá úkol ústně / na papíře a sleduje, zda hráče baví
   a kde je hranice obtížnosti. Teprve pak se vyvíjí. (Příklad: hádanka písmen → baví ho, hláska uprostřed
   slova je nejtěžší.)

## Technické řešení
- **Hra běží na notebooku hráče s Linuxem** (Firefox) – **jen hraní**, otevírá se z GitHub Pages
  (záložka/zástupce na ploše). Na NB se nic neklonuje ani nevyvíjí.
- **Hra není responzivní.** Pevná plocha 1280 × 720, Phaser ji zmenší/zvětší na okno (FIT) – cíl je notebook.
  Telefon hru nezobrazuje: má **vlastní jednoduché stránky na výšku** (čtečka kódů – fáze 3, terminál – fáze 6).
- **Vývoj probíhá na Windows ve VS Code** (složka `AIWorkspace\projekty\Pumpar`, mimo Dropbox). Na každém
  vývojovém PC je projekt naklonovaný z GitHubu; jiná synchronizace kódu není.
- **Stolní PC (Windows)** – slouží jen k případnému generování zvuků (je na něm GoldWave na úpravu nahrávek),
  nevyvíjí se na něm. Nahrávky ukládá do
  `Dropbox\Weby\Pumpar-zvuk`; do hry se hotové MP3 dostanou zkopírováním do `public/hlas/` a commitem (README → Hlas).
- **Jazyk: TypeScript** (od 2026-11-16; původní jednosouborová hra byla v JS). TypeScript 7, režim `strict`,
  jen „odmazatelná“ syntaxe (`erasableSyntaxOnly` – bez `enum`/`namespace`), importy s příponou `.ts`.
  Kontrolu dělá `tsc` (`npm run typecheck`, i součást `npm run build` → chyba typů zastaví nasazení).
- **Engine: Phaser 4** (+ Vite, obojí lokálně v projektu). Původně plánován Phaser 3; při zakládání
  (2026-11-16) byla aktuální stabilní 4.2.1 → zvolen Phaser 4.
- **Node.js LTS** (v26). `node_modules/` a `dist/` nejsou v gitu (`npm install` po naklonování).
- **Telefon = vzdálená čtečka a platební terminál.** K dispozici Android i iPhone.
  - Skenování kamerou na obou (Android: `BarcodeDetector`, iPhone/záloha: ZXing).
  - NFC nálepky (NTAG, Web NFC) jsou k dispozici, ale odloženy – později bonus jen pro Android.
- **Spojení telefon ↔ NB: PeerJS (WebRTC)**, párování přes QR kód zobrazený na NB. Bez vlastního serveru.
- **Hosting: GitHub Pages (HTTPS)** – nutné kvůli kameře v telefonu. Hra na NB může běžet i z `localhost`.
- **USB čtečka (HID)** – chová se jako klávesnice (kód + Enter); vyvíjí se a testuje psaním na klávesnici.
  Deklaruje i 2D kódy → **QR kódy lze používat vedle Code128** (čte je i telefon).
  - **Pozor na české rozložení klávesnice:** čtečka posílá klávesy dle US layoutu, s CZ layoutem
    přijde `P101` jako `P+é+` (číslice → `+ěščřžýáíé`, prohozené Y/Z). Řešení: nastavit jazyk
    ve čtečce (konfigurační kódy z manuálu) a navíc v `scanInput` převádět `ěščřžýáíé` → `1–9,0`.
- Webkamera NB jen jako záloha (malé kódy čte špatně).
- **Platba kartou = hraná** (herní karta s kódem + PIN na klávesnici), žádné skutečné platby.

## Architektura
```
Phaser scény (to, co je vidět): zámek │ banka │ stojan │ parkoviště │ vzduch │ obchod │ listina
        ▲ události (sběrnice): 'scan' {kod, info}, 'psani' {text}
Služby – TypeScript bez závislosti na Phaseru (src/services/):
  codes, scanInput – rozpoznání a vstup kódů (klávesnice / čtečka; později kamera, telefon)
  katalog          – kód → zboží a cena
  penezenka, ucet  – karty a zůstatky, nezaplacený benzín
  denik, vysledky  – záznam plateb, výsledková listina
  pump, air, lock, den, auta – stojan, vzduch, zámek, herní den, auta
  voice, beep      – hlas a zvuky
  phoneLink        – (plán) PeerJS spojení s telefonem
```
Pravidlo: služby nevolají Phaser, scény nevolají přímo hardware. Vše přes sběrnici událostí.

## Formát kódů (Code 128 / QR)
**Písmeno + 3 číslice. Písmeno = první písmeno kategorie** → hráč se učí písmena
(velké písmeno na štítku). Zároveň se kódy nepletou s EAN v bytě. Sloupec „Písmeno jako…“ = jak se písmeno
pojmenuje (štítky, rodič, případná hádanka); hra ho při pípnutí neříká (viz Hlas).

Zakázaná písmena:
- **s diakritikou** (Č, Š, Ř, Ž) – čtečka přes klávesnici je spolehlivě nepošle,
- **Y a Z** – prohazování na CZ klávesnici,
- **X** – pro hráče znamená „chyba“.

Tedy čokoláda i zmrzlina → `S`.

| Kód | Kategorie | Písmeno jako… | Příklad |
|-----|-----------|------------------|---------|
| `Pxxx` | pití (pitíčko, káva) | „Pé jako pití“ | `P001` |
| `Sxxx` | sladkosti (sušenka, zmrzlina, čokoláda) | „Es jako sladkosti“ | `S001` |
| `Jxxx` | jídlo (párek, rohlík) | „Jé jako jídlo“ | `J001` |
| `Hxxx` | hračky | „Há jako hračky“ | `H001` |
| `Axxx` | autíčka | „Á jako auto“ | `A001` |
| `Mxxx` | mytí auta (myčka) | „Em jako myčka“ | `M001` |
| `Vxxx` | vysavač | „Vé jako vysavač“ | `V001` |
| `Nxxx` / `Dxxx` | palivo Natural / Diesel | „En jako Natural“ | `N001` |
| `Bxxx` | herní bankovka (číslo = hodnota v tečkách) | „Bé jako bankovka“ | `B020` |
| `Kxxx` | herní platební karta | „Ká jako karta“ | `K001` |
| `LA999` | **vlečka** 🚛 (odtahovka) – kód „SPZ se 3 číslicemi“, s auty se nesplete | – | `LA999` |
| `LA888` | **kanystr** ⛽ (5 L) – stejný princip jako vlečka | – | `LA888` |
| `9xxx` | rodičovské povely – **jen číslice**; `9200` = smazat auta (na 🅿️) | – | `9200` |

Kategorie jsou **návrh – před prvním tiskem odsouhlasit s hráčem** (viz Pravidla jsou zákon). Úkoly typu „Pípni něco na Es“ / „Dones všechno na Pé“.

### SPZ aut (2026-11-16)
**Slabika + 2 číslice**, v kódu bez pomlčky (`LA01`), na obrazovce s pomlčkou (`LA-01`).
Hráč nečte, ale slyšené slovo umí rozdělit na slabiky → slabiku se naučí poznat.
- `LA01`–`LA10` – auta hráče,
- `KE01`–`KE10` – auta rodiče.
- Nekoliduje se zbožím (zboží = 1 písmeno + 3 číslice, SPZ = 2 písmena + 2 číslice).
- Písmena slabik podléhají stejným omezením (bez diakritiky, bez X, Y, Z). Pomlčka do kódu nepatří
  (čtečka s CZ rozložením by poslala jiný znak).
- Hlas: „La – nula jedna“ (nulu vždy vyslovit – hráč ji tak čte).
- Původ slabik se v repozitáři neuvádí (osobní údaje).
- **SPZ se pípají:** štítek je na autíčku nebo na **prošlé platební kartě** (stane se znovu „funkční“).
  Pípnutí = auto přijelo ke stojanu.
- **SPZ ≠ konkrétní autíčko.** Kód říká jen „čí auto a kolikáté“. Které autíčko to je a jak vypadá
  ve hře, je samostatné, **měnitelné přiřazení** – hráč si auta přerozděluje.
- Rozpoznání: `parseCode` → `druh: 'auto'` (`spz`, `majitel`), tabulka slabik `SPZ_SLABIKY` v `codes.ts`.

## Tisk štítků (2026-11-16)
| Co | Kam | Čím | Poznámka |
|---|---|---|---|
| **Zboží** (`P001`, `S001`…) | **laminovaná visačka**, hráč ji přiváže/uváže na zboží | laser (papír) + laminace + dírka | hráč sám rozhoduje, co čím označí |
| **SPZ** (`LA01`, `KE01`) na kartě | prošlá platební karta | **laser + QR H** (laminovaný / přelepený štítek) | místo na velký QR, odolné slunci |
| **SPZ** na velkém autíčku | autíčko | D30 termoštítek, Code128 (jde z plastu dolů) | termotisk bledne na slunci |
| **SPZ** u malého autíčka | visačka **u auta** (ne na něm) | laser + QR H + laminace | štítek by se na malém autě zdeformoval a čtečka ho nepřečte |
| **Peněžní karty** (`K001`–`K007`) | prošlá platební karta | **štítek Code128** z aplikace tiskárny, nalepený na světlý podpisový proužek (2026-11-26; `karty.html` s QR H zůstává jako záloha) | sada 1 × 20, 2 × 15, 4 × 10 |
| **Služební karta** (`K000`) 🔑 | prošlá platební karta | **štítek Code128** jako peněžní karty | jediná karta obsluhy: odemyká benzínku **a** v obchodě dělá storno = restart (viz níže), `karty.html` |
| **Bankovky** (`B020`) | kód přímo na papírové bankovce | laser, papír | bez samolepek |
| **Rodičovské kódy** (`9001`) | list pro rodiče | laser, papír | hráč je nemá mít po ruce |

- **Peněžní karty se zůstatkem** (rozhodnutí 2026-11-22, nahrazuje „karty s pevnou hodnotou `Bxxx`“ z 2026-11-18):
  **každá karta má vlastní kód** `K001`–`K007` a počáteční hodnotu (`K001` = 20, `K002`–`K003` = 15,
  `K004`–`K007` = 10; tabulka v `penezenka.ts`). **Zůstatek se drží po celý herní den**, nový den = karty zase plné.
  Na štítku je jen kód (od 2026-11-26 Code128, viz tabulka; `karty.html` s QR jako záloha) –
  **hodnotu hráč pozná podle barvy karty**. Nákup se platí
  jednou kartou; na kterou zůstatek nestačí, ta je odmítnuta ❌. Přečerpání zatím ne (nápad rodiče).
  **Proč (cíl rodiče):** hráč se má naučit, že **platební karta není bezedná peněženka** – ani při skutečném
  nákupu. Během jedné hry (herního dne) si hlídá, kolik si ještě může dovolit – zůstatky vidí na kartách
  a u stojanu. Nezjednodušovat na nekonečnou kartu ani na doplňování karet během dne (to dřív dělal vzduch).
  Kódy `Bxxx` zůstávají pro bankovky/mince (fáze 5).
- **Benzín se platí v obchodě a bez zaplacení se neodchází** (rozhodnutí 2026-11-22): po tankování „🛒 Jít platit“,
  benzín je v košíku a nedá se vrátit; když karta nestačí, hráč ubere zboží. Navigace je do zaplacení zamčená.
  Nezaplatí-li benzín žádná karta, služební karta `K000` = **restart** (karty plné, hráč si je vybere znovu,
  čas dne běží dál). U stojanu je vidět zůstatek aktivních karet (kolik zbývá na nákupy).
- **Výběr karet na začátku kola = strop** (rozhodnutí rodiče 2026-11-24, scéna `BankaScene`): po odemčení benzínky
  a po restartu `K000` hráč **zajede autem do banky** 🏦 (nápad rodiče 2026-11-26) a karty si tam **aktivuje** klepnutím nebo pípnutím; součet = strop teček na kolo, který pak
  hlídá. Aktivní karta svítí a má zelené ✔, neaktivní je bledá. Během kola se karty nepřidávají a ve hře jsou
  jen aktivní. **Druhé pípnutí už aktivní karty = jen chybový zvuk a zatřesení, bez ❌.**
  **❌ je vyhrazený pro kritické chyby** – např. použití nesprávné karty (neaktivní / neznámé) při placení
  (obchod 🛒 i vzduch 🛞). Po ✅ ➡️ ⛽ auto z banky odjede ke stojanu.
- **Karty jsou i na obrazovce** (hra je hratelná bez čtečky): obchod i vzduch ukazují aktivní karty
  ze sady `K001`–`K007` se zůstatkem; zaplatit jde **klepnutím na kartu nebo jejím pípnutím**.
- **Platba se potvrzuje PINem jako při skutečném nákupu** (rozhodnutí rodiče 2026-11-27): pokladní (hráč) vybere
  kartu, **zákazník (rodič) zadá PIN `1111`** na terminálu (klepáním nebo na klávesnici + Enter). Na kartu,
  na kterou zůstatek nestačí, se PIN nezadává – odmítne se hned ❌. Odečet až po správném PINu; špatný PIN = ❌,
  zkouší se znovu (zatím bez blokace). ↩️ zavře terminál bez placení. **PIN nikdy nic nestornuje** – storno
  zůstává jen služební karta `K000`; terminál vypadá jinak než dveře (modrý rám, 💳 a částka nahoře).
  `PIN_KARTY` (`penezenka.ts`) je samostatné pravidlo vedle kódu dveří `KOD_DVERI` – dnes stejná hodnota,
  v dílně ✏️ se smí měnit zvlášť. Nahrazuje plán „PIN 1234 na telefonu“ (fáze 6).
- **Ceny se na štítky netisknou.** Visačka nese jen co to je (písmeno kategorie, obrázek, kód).
  Kolik to stojí, určuje ceník ve hře (nastavuje „vedoucí benzínky“ v dílně ✏️) – změna ceny = žádný nový tisk.
- **O značení rozhoduje hráč.** Hra nekontroluje, na čem visačka visí. Pomůcka: **obrázkový seznam
  „kam co“** (jako pexeso – obrázek na visačce = obrázek na seznamu), žádný text.
- **Hlas popisuje, nepřikazuje**, aby hráče neomezoval v rozhodování.
- **Laser + laminace:** visačky, bankovky, obrázkový seznam. Tisk ovládá rodič, hráč podává papíry.
  Černobíle → **černé piktogramy s výraznými obrysy** (barevná emoji vyjdou šedě); ve hře zůstávají
  barevná emoji a piktogram s emoji musí být jasně „stejná věc“.
  Stránka `tisk.html` vykreslí arch přímo v prohlížeči (CSS v mm, `@page A4`) → tisk / PDF.
- **Phomemo Smart Mini Label Maker D30** (BT, tisk z aplikace v telefonu, štítky **12 × 30** nebo 12 × 40 mm,
  203 dpi = 0,125 mm/bod): SPZ a karty. Obrázky štítků generuje `tisk.html` (sekce D30) **přesně v bodech
  tiskárny**, čistě černobílé → stáhnout PNG do telefonu → aplikace Phomemo, vložit bez změny velikosti.
  - Code128 `LA01`: 2 body/modul (0,25 mm) = 24,8 mm → vejde se na 30 mm i s textem `LA-01` pod kódem;
    3 body/modul (0,375 mm) jen na 40 mm.
  - QR (21 × 21 modulů) s opravou chyb **H (30 %)** – u 4znakových kódů nezvětší rozměr; 3 body/modul ≈ 9,4 mm
    (tichá zóna 2), 4 body/modul ≈ 11,5 mm (tichá zóna 1); vedle velký text `LA-01`.
  - Výpočty v `src/tisk/d30.ts` (testy), vykreslení `src/tisk/d30Render.ts`.
- **QR všude s opravou chyb H** (i na laserových visačkách) – snese škrábance a odlesk fólie.
- **Preferovaný kód: QR** (karty, visačky). Důvody: snáší čtení z úhlu (telefon si podle rohových
  čtverců dopočítá perspektivu, u čárového kódu to nejde), poškození i odlesky. Code128 jen tam, kde je
  málo místa na výšku (D30). Test rozhodne hlavně o **nejmenší spolehlivé velikosti QR**.
- **D30 (12 × 30 / 12 × 40) = Code128** (test 2026-11-18: čtečka přečetla Code128 bez problémů,
  QR H na 12 × 40 jen s obtížemi – je na tak malý štítek příliš malý).
- **Hře je jedno, z jakého druhu kódu text přijde** (Code128, QR, ruční psaní) – rozhoduje jen obsah
  podle Formátu kódů. Stejný kód proto může být na jedné věci jako QR a na jiné jako Code128.
- **Code39 se nepoužívá** – nemá povinný kontrolní znak, chybné čtení projde jako jiný znak (zkušenost rodiče:
  více chyb než Code128, který má kontrolní součet vždy).
- **Termotisk (D30) bledne/černá na slunci a v teple** – jen tam, kde je potřeba snadné odlepení a štítek
  nebude na slunci. Laserový toner pod laminací vydrží.
- **Visačky – tisk a laminace:**
  - visačka **38 × 52 mm**, na list A4 **5 × 5 = 25 visaček těsně vedle sebe** (tmavě šedé čáry = střih,
    jeden střih oddělí dvě visačky), nahoře **10 mm volno na dírku** (čárkovaný kroužek pro děrovačku),
    pod tím velké písmeno + piktogram, dole kód,
  - postup: vytisknout (100 %, bez okrajů) → vystříhat (zvládne hráč – čáry jsou výrazné) → do kapsy **A5** rozložit **3 × 3 s mezerami
    ~8 mm** (fólie se spojí jen tam, kde není papír) → laminovat → stříhat uprostřed mezer → děrovačka,
  - **kdo co dělá:** tisk a laminace rodič v kanceláři (běžný laminátor – hlídat zavedení fólie, horký),
    stříhání papíru hráč doma, stříhání zalaminované fólie (tuhá) zkusí hráč, jinak rodič,
  - stránka **`tisk.html`** (na webu `…/Pumpar/tisk.html`) – zatím technický test velikostí kódů.
- **Termoštítky nelaminovat za tepla** (zčernají). Laminuje se jen laserový tisk.

## Benzínka, stojan a obchod
- **Zámek:** na začátku volba 🧑‍🔧 obsluha (odemkne kódem `1111` nebo služební kartou `K000` kdykoli) / 🚗 zákazník
  (kód nemá, čeká na otevírací dobu podle ručičkových hodin; před ní 3 pípnutí jako časové znamení). Jeden zámek
  pro všechno (stojan, vzduch, obchod); 🔒 v navigaci zavírá a končí den.
- **Herní den:** hlášení 2 minuty před koncem směny, pak konec dne; ☀️ = nový den.
- **Stojan:** předvolba (klávesnice, 5 / 10 / 15 L, 🎲), tankování rychle ⬆️ / pomalu ⬇️. Bargraf plnění: do poloviny
  oranžový, od poloviny zelený (od ní platí bod), přetečení červené. Režim s obchodem: předvolby „🛒“, po tankování
  „Jít platit“; benzín jde platit od 0,80 L do 20 teček (největší karta).
- **Obchod:** nejdřív zboží (klepnutí / pípnutí), útrata roste číslem i tečkami, klepnutím v košíku se zboží vrací;
  pak hráč zvolí kartu. Benzín je v košíku modrými tečkami. Platit lze klepnutím i pípnutím.
- **Každé pravidlo bodů projít otázkou „jak to hráč obejde?“** (např. „crknutí“ benzínu kvůli bodu).
- **Herní PIN nesmí být shodný se skutečným** – ukládá se v prohlížeči nechráněně.

## Vlastní zboží z obalů 🏷️ (dílna ✏️, nasazeno 2026-12-05)
- Hráč v obchodě pípne **čárový kód z obalu** nebo neznámou visačku **angličáka** (`A…`) a založí zboží sám:
  kategorie (jen u obalu; obrázek + písmeno S, P, J, H, A) → obrázek (6 náhodných emoji, 🔄 jiné) → cena tečkami.
  Ostatní neznámé herní kódy jsou dál ❌. Nové zboží jde rovnou do košíku; příště stačí pípnout.
- Ceny nabízené podle kategorie (od 2 do 12 teček), srdíčka rostou rychleji než cena (`vlastniZbozi.ts`).
- **4 místa** pod regálem (košík je kvůli nim nižší). Nové zboží nenahrazuje stávající; při plných místech hráč
  sám vybere, které smaže. Smazat lze i 🗑️ na místě s potvrzením ✅ / ↩️.
- Deník ukládá obrázek a srdíčka při prodeji, takže smazané zboží z listiny nezmizí.

## Dofukování kol 🛞 (prototyp, dílna ✏️)
- Auto shora jako plánek, kola z boku; splasklé má dole plošku. Náhodně 1–4 splasklá, hráč kola vybírá a platí.
- Cena podle barvy disku: 🔵 2, 🔴 3, 🟢 5 teček; na jedné nápravě stejná barva. Kontrola plného kola 1 tečka.
  Nápověda cen je vždy zapnutá. Občas (asi 35 % aut) je za autem vozík s další nápravou.
- S prázdným kolem se nejezdí (❗); doplatit lze další kartou.

## Výsledková listina 🏆 (2026-11-27)
**Jedna společná listina za herní den** – žádné dělení na LA / KE (hráč a rodič hrají spolu: rodič je zákazník
a platí, hráč je pokladní a vybírá kartu). Scéna 🏆 v navigaci (místo bývalého 📟), stejná listina na konci dne.
Hodnotí se **práce pokladního**, ne utrácení zákazníka (v souladu s WISH Infografika dne).
- **⭐ hvězdy za výběr karty – čím víc přemýšlení, tím víc.** Rozhoduje zůstatek karty **po** platbě:
  dočerpání karty **platbou 1 tečky = 6 ⭐** (nejvíc – hráč sám objevil, že 1 tečku stojí kontrola plného kola 🛞
  a 1 litr benzínu ⛽; zboží za 1 tečku se proto nepřidává), vyčerpaná karta **10 = 5, 15 = 4, 20 = 3**,
  zbytek 1–2 = 2, 3–5 = 1, víc = 0. Platba 1 tečkou z karty, kde ještě něco zbude, se hodnotí podle zbytku
  (jinak by šlo sbírat hvězdy kontrolou kola dokola).
- **❤️ srdíčka za snahu ve všech částech hry:** zboží podle katalogu, rostou rychleji než cena (🍪 1, 🍦 1, ☕ 2,
  🧃 2, 🌭 3, 🏎️ 5 – drahé zboží rychle čerpá kartu, má se vyplatit; lineární srdíčka by kvůli stropu karet daly
  za den vždy stejně); benzín a vzduch 1 ❤️ za započaté 3 tečky, **benzín jen od poloviny předvolby**.
- Odměna se ukáže **hned po zaplacení** (⭐ ❤️ letí k 🏆, vyčerpaná karta se rozzáří a zbledne). 0 ⭐ = bez ❌.
- **Restart `K000` je bez postihu** – body i deník zůstávají.
- Počty jsou **návrh do dílny ✏️** – mění se jen v `PRAVIDLA_BODU` (`vysledky.ts`) a `srdicka` v katalogu.
- Listina patří k hernímu dni (`HerniDen.id` v deníku – přežije i obnovení stránky); nový den = prázdná.

## Auta se spotřebou 🚗⛽ (2026-11-27)
Hráč si **pípne svá autíčka do hry** (SPZ). Během směny jim **ubývá benzín** – každé má jinou spotřebu. Podle
**parkoviště 🅿️** si sám najde auto, které potřebuje dotankovat. Prázdné auto přiveze **vlečka** 🚛.
- **Pípnutí neznámé SPZ** (na 🅿️ nebo u ⛽) auto přidá; náhodně dostane **nádrž 10 / 15 / 20 L** a **spotřebu**
  malou / střední / velkou = **½ / ¾ / 1¼ nádrže za směnu** (20 min). Spotřebu hráč nevidí, pozná ji podle
  toho, jak rychle benzín ubývá. Spotřeba je podílem nádrže, takže **každé auto během směny dojede na rezervu**
  a tankování je nutnost, ne jen doplnění (změna 2026-11-28 po testu: LA-01 dřív rezervy nedosáhlo).
- **Na začátku každého kola** (odemčení benzínky, restart `K000`, tedy i každý nový den) dostanou auta **rozvrh
  nádrží**. Na rezervu (¼) nejedou naráz, ale postupně po směně: první auto začíná rovnou na ¼, další o
  20 min / počet aut později. Pořadí je každé kolo jiné a pozdní místa dostanou jen auta, která na rezervu
  stihnou dojet. Dvě auta se občas sejdou (prázdné jedno a na rezervě druhé). Rodič to přijal: hráč
  zvolí, jestli jedno dotankuje a druhé přiveze, nebo vezme kanystr. Auto přidané během směny má **⅔**.
- Benzín ubývá **jen během běžící směny**; stav se dopočítá z času (`stav₀ − spotřeba × čas směny od t₀`).
- **🅿️:** SPZ jako skutečná tabulka (hráč porovnává znaky) + sloupec nádrže (délka podle kapacity) + litry.
  Pod polovinou oranžová, **pod ¼ bliká červeně (rezerva)**, prázdné auto šedé s 🪫 – **žádné ❌**, nic se nestalo.
  Auta se neřadí – najít, komu dochází, je hráčova práce.
- **U stojanu pípnutá SPZ = auto přijelo:** bargraf je nádrž auta (šedě co v ní bylo, barevně natankované, plná =
  kapacita auta, přetečení červeně). Předvolba zůstává hráčova volba. Zaplacený benzín dostane auto (nejvýš plnou
  nádrž); nezaplacený (storno `K000`) ne. Bez SPZ se tankuje jako dřív.
- **Prázdné auto samo nepřijede** (🪫 + nápověda 🚛). **Vlečka `LA999`** + SPZ = přitáhne ho ke stojanu; kolikrát
  za den, je jedno.
- **Kanystr `LA888`** (2026-11-28, nutnost: velké auto se nevejde na vlečku, takže by při 0 nešlo natankovat).
  - U stojanu se pípne místo SPZ a natankuje se jako auto (nádrž 5 L, platí se jako benzín).
  - U stojanu s kanystrem je **předvolba nejvýš tolik, kolik se do něj ještě vejde** (prázdný 5 L, s 2 L jen 3 L;
    plný 0 – nejdřív přelít). Platí pro klávesnici i tlačítka (2026-11-30, všímavý hráč).
  - Na 🅿️ pak `LA888` a SPZ auta: přeleje se tolik, kolik se do nádrže vejde, zbytek zůstane v kanystru.
  - Kanystr je vidět nahoře na 🅿️. Na začátku každého kola je prázdný.
- Starší uložená auta se na novou spotřebu převedou sama (`pumpar.auta.verze`).
- Auta a kanystr se pamatují v prohlížeči (`pumpar.auta`, `pumpar.kanystr`); rodič je smaže kódem `9200` na 🅿️.
- Odměny 🏆 se s auty zatím neladí (❤️ za benzín dál podle předvolby) – listina je jen závěrečná informace.
- Čísla jsou **návrh do dílny ✏️** – mění se jen v `TABULKA_AUT` (`auta.ts`). Je to nové pravidlo pro hráče
  (Pravidla jsou zákon) – platí po ukázce a „orazítkování“.

## Hlas
Rozhodnutí 2026-11-27 (nahrazuje původní návrh „hlasové pokyny, písmena při každém pípnutí“):
- **Hlas jen tam, kde je to fajn** – slavnostní chvíle a věci, které hráč zná ze skutečného světa.
  Málo frází = neomrzí se, a hra se rychle načítá.
- **Fráze** (jediný zdroj pravdy: `FRAZE` v `src/services/voice.ts`, klíč = název souboru):

  | Klíč | Text | Kdy |
  |------|------|-----|
  | `otevreno` | Benzínka je otevřená! | odemčení dveří / zákazník vejde |
  | `uzaviraji` | Pokladny se budou uzavírat. | hlášení před koncem směny (po gongu) |
  | `zavreno` | Benzínka je zavřená. | konec dne (po gongu) |
  | `zadejte_pin` | Zadejte PIN. | otevře se platební terminál |
  | `platba_prijata` | Platba přijata. | správný PIN |
  | `vlecka_vyjizdi` | Vlečka vyjíždí! | pípnutí vlečky `LA999` (stojan, 🅿️) |

- **Bez hlasu:** čísla, ceny, zbytky, počty ⭐❤️ (počítá hráč – hlas by počítal za něj), chyby ❌ (stačí zvuk
  a zatřesení), tankování, vzduch, odměny, navigace, klávesnice, SPZ (porovnávat znaky umí sám), rodičovské kódy.
- **Písmena při pípnutí zboží zatím ne** (po desátém „Pé jako pití“ by to otravovalo) – patří spíš do hádanky
  písmen (WISH). Hlášení rezervy auta taky ne (stačí blikání). Rozhodne hráč.
- **Nahrané MP3** v `public/hlas/<klic>.mp3` – žádné TTS za běhu (české hlasy ve `speechSynthesis` na Linuxu
  chybí / zní špatně). Soubor se stáhne až při prvním přehrání. **Chybějící soubor se tiše přeskočí** – hra
  funguje i bez nahrávek, fráze lze nahrávat postupně.
- Služba `voice`: `hlas().rekni(klic)`, `rekniPo(ms, klic)` (např. až dozní gong); fronta – fráze se
  nepřekřikují, stejná čekající fráze se nepřidá podruhé; `zapnuto` = vypnutí.
- **Jeden hlas pro celou hru: Microsoft Jakub** (rozhodnutí 2026-11-27 – bez hláskování písmen stačí; Speechtech
  byl lepší jen na samotná písmena). Generuje se skriptem přes WinRT (`SynthesizeSsmlToStreamAsync`, skript
  uložit jako UTF-8 **s BOM**, jinak PowerShell 5.1 pokazí diakritiku) – všechny fráze do jednoho WAV s pauzami,
  v GoldWave normalizovat celé, pak nastříhat (krátký fade 5–10 ms) a uložit MP3 mono 64 kb/s.
  Nová fráze = řádek do `FRAZE` + soubor.
- **Kde leží nahrávky:** pracovní WAV a MP3 před nasazením jsou **mimo repozitář** ve složce
  `Dropbox\Weby\Pumpar-zvuk` (dostupná na všech PC, i na stolním). Do hry jde jen hotové MP3 zkopírované do
  `public/hlas/<klic>.mp3` → commit + push. Složka `zvuk/` v projektu se už nepoužívá (zůstává v `.gitignore`).
- Zkušenosti z výběru hlasu (pro případnou hádanku písmen): písmena se hlasu zadávají **názvem** („em“, „bé“,
  „chá“), samotné písmeno zní ztlumeně → fráze typu „Em. M jako myčka.“; Jakub: SSML
  `<prosody rate="-35%" volume="+60%" pitch="+10%"><emphasis level="strong">bé!</emphasis></prosody>`.
  Balabolka a gTTS se nepoužívají.
