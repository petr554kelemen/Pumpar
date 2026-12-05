# Dev notes – Čerpací stanice

Provozní poznámky: co je otevřené, plán, TODO, chyby a přání.
Popis hry, zásady návrhu a technická rozhodnutí jsou v [README.md](README.md),
starší záznamy v [HISTORIE.md](HISTORIE.md) (nečíst celé, jen hledat).

**Pravidla pro zápis (všechny modely):**
- Po práci přidej řádek do **Stav** (datum, kdo, co) a uprav **Další krok**.
- Hotovou fázi zaškrtni. Nové trvalé rozhodnutí zapiš do README.md.
- BUG → po opravě přesuň do FIX (s datem a stručným popisem opravy).
- WISH = nápady hráče a rodiče; do plánu/TODO se přesouvají až po domluvě s uživatelem.
- Ve „Stav“ zůstávají poslední sezení (asi 5 záznamů). Starší a zastaralý text **nemaž, přesuň** do HISTORIE.md.

## Další krok
- **Vyzkoušet s hráčem:** kanystr `LA888` a auta na rezervě (stíhá je? vlečka, nebo kanystr, když se sejdou dvě?),
  výsledková listina 🏆 + PIN, výběr karet v bance, benzín placený v obchodě.
- **Ukázat v dílně ✏️** (prototypy, ne schválená pravidla): auta se spotřebou, banka (karty se aktivují tam),
  dofukování kol 🛞, odemykání benzínky a hodiny, počty bodů 🏆.
- **Tisk:** štítky vlečky `LA999` a kanystru `LA888` (D30, Code128; do té doby napsat kód + Enter).
- **Sledovat:** baterii notebooku při hraní (po omezení na 30 snímků/s; dřív asi 40 % za hodinu).
- **Hlas:** projít zbývající hlášky ve hře.
- Otevřené otázky: tankování bez nákupu v obchodě se do listiny nedostane (platí se až v obchodě) – v pořádku?
  Další krok fáze 4: body za nákup / tankování do uzávěrky.

## Plán (fáze)
Hotovo: 0 (kostra), 2 (vstup kódů), hlas, stojan, obchod, banka, vzduch (prototyp), zámek a herní den,
listina 🏆 + PIN, auta se spotřebou. Podrobný původní text je v HISTORIE.md.
Pořadí: 1 a 4 souběžně → 3.

- [ ] **1 – Katalog + tisk:** ☐ vytisknout testovací list `tisk.html`, zalaminovat, ověřit čtečkou i telefonem,
  zvolit typ a velikost kódu; ☐ bankovky, obrázkový seznam „kam co“, katalog (po dílně s hráčem).
- [ ] **3 – Telefon:** stránka pro telefon, párování přes QR, skenování kamerou, kód se pošle do hry na NB.
- [ ] **4 – Převod hry do Phaseru:** ☐ vyzkoušet s rodičem napojení stojanu a obchodu; ☐ zboží a ceny do dílny ✏️;
  ☐ sladit barvy karet na obrazovce se skutečnými kartami.
- [ ] **Garáž:** vzhled a jméno autíčka, přiřazení SPZ → autíčko měnitelné rodičem/hráčem; pípnutí = i úkol „natankuj …“.
- [ ] **5 – Peněženka:** trvalý zůstatek, placení naskenovanými bankovkami, výpočet vrácení.
  **Volba platby jako na samoobslužné pokladně (nápad hráče):**
  - ✅ hotovo v obchodě (2026-11-22, zůstatek po herní den; u vzduchu platí pípnutá `K…` taky).
  - 💳 **Kartou (jednodušší):** karta (`K…`, stará platební karta s QR) má **zůstatek** uložený ve hře
    (vytištěné tečky by neubývaly → zůstatek se ukáže po pípnutí). Hráč vybere kartu, na které je dost
    (porovnání). Tečky z karty viditelně odletí k nákupu (odečítání), zůstatek se zmenší. Málo teček = odmítnuto ❌
    „nedostatek financí“ → jiná karta. Jedna karta na nákup.
  - 💵 **Penězi (těžší):** bankovky/mince **1, 2, 3, 5, 10** (`B001`, `B002`, `B003`, `B005`, `B010`).
    Pípá postupně, hra plní „nádobu“ teček nákupu (sčítání vidět), přeplatek se vrací tečkami.
  - Nahrazuje předchozí návrh „karty s hodnotou 10/15/20“.
  - **Zachovat zobrazení ze staré verze:** hráč už skládá částku – vidí **prázdné tečky = kolik zbývá** a porovná
    je s cenou výrobku. Karta i mince používají stejný obraz → pro hráče se prakticky nic nemění.
  - **Do dílny ✏️:** počáteční zůstatek karty a jak se dobíjí (výplata za tankování?), vzhled mincí
    (laminovaná kolečka s QR, tečky, barva podle hodnoty), kolik kusů od každé hodnoty, PIN/terminál (fáze 6).
  **Odměna za přesnost tankování** (návrh do dílny ✏️ s hráčem):
  - Pozorování ze staré verze: hráč „cukne“ hned na začátku (aby nepřelil) a zbytek bankovky utratí
    v obchodě, vždy si vezme největší bankovku → tankování ho nic nenaučí.
  - Nově: odměna podle vzdálenosti od předvolby, **stejně pro nedolití i přetečení**:
    přesně 5 teček + 🏆 · do 0,1 L 4 · do 0,5 L 3 · do 1 L 2 · do 2 L 1 · dál 0.
  - Přesnost zobrazit graficky (terč / ukazatel s pásmy zelená–žlutá–červená + ručička), ne číslem.
  - Odměna jde do peněženky → peníze na obchod si hráč vydělá u stojanu.
  - Hráč: **riziko vs. jistota – rychlost tankování.** 🐢 pomalu = snazší trefa, menší bonus; 🐇 rychle =
    těžší trefa, větší bonus. Návrh: rychlost **násobí** odměnu za přesnost (rychle + vedle = pořád 0 → nevznikne
    nový podfuk). Volba: dvě pistole (🐢/🐇) nebo délka držení. **Do dílny ✏️:** velikost bonusu (×2 / +2),
    způsob volby, rychlá pistole od začátku nebo až po zvládnutí pomalé. Nanečisto: konvička vs. kelímek, čárka.
  - (Stará verze `public/stara-verze.html` smazána 2026-11-30 – hráč se k ní nevrací; pravidla zná z nové hry.)
- [ ] **6 – Platební terminál:** telefon ukáže částku → sken karty `K…` → PIN → „Platba schválena“ + účtenka.
  - ✅ **2026-11-27: terminál s PINem nejdřív ve hře na NB** (obchod i vzduch, `terminal.ts`): **PIN = 1111**
    (rozhodnutí rodiče, nahrazuje 1234 níže), zadává ho zákazník (rodič), PIN nic nestornuje. Telefon později.
  - **PIN (hráč si PINy pamatuje a zadává, i 6místné):** **jeden univerzální PIN pro všechny karty**
    (každá karta svůj = náročné pro rodiče): ~~PIN = 1234~~ → 1111 (rodič může změnit kódem `9…`?).
    Klávesnice s číslicemi na telefonu, zadání jako hvězdičky. Špatně = ❌ „Špatný PIN“; po 3 pokusech blokace?
    (odblokuje rodič kódem `9…` = „banka“) – rozhodne dílna. Zůstatek až po správném PINu?
  - **Herní PIN nesmí být shodný se skutečným** (je uložen v prohlížeči nechráněně) – vymyslet nový.
- [ ] **Otevírání benzínky – co zbývá:** do dílny ✏️ zavírání tlačítkem nebo kódem, vzhled „zavřeno“. Později hlas
  „Bylo právě šest / sedm / osm hodin.“
  - **Čekání zákazníka (nápad rodiče):** před otevírací dobou nabídnout dvě cesty (obrázky, bez textu):
    🎮 **zahraj si hru** (minihra na čekání – navázat na fázi 7 „minihry za odměnu“; po otevírací době zpět
    ke dveřím) nebo 🚗↩️ **přijeď za chvíli** (auto odjede, scéna se ztlumí / hodiny poběží, v otevírací době
    přijede znovu – stejný mechanismus jako WISH Státní svátek). Kterou minihru – do dílny ✏️.
  - **Jeden zámek pro všechno** (upřesnění rodiče): s benzínkou se souběžně otevírá i obchod, myčka a pumpa
    (vzduch 🛞). Odpovídá to hře – všechny scény jsou dostupné až po odemčení, 🔒 zavírá všechno.
  - **Do dílny ✏️:** co dělá zákazník uvnitř (obchod?), délka čekání (2 min), zda obsluha musí taky čekat
    na otevírací dobu (cedulku otočit sama?), počet pokusů kódu.
- [ ] **Žetony – vysavač a vzduch (nápad hráče):** vysavač (V) i dofoukání vzduchu jedou jen na žeton.
  Žeton se koupí v obchodě za peníze ze hry → pípnout u stroje → běží (ubývající čas graficky) → „hotovo“.
  Bez žetonu: „Potřebuješ žeton.“ **Do dílny ✏️:** jeden žeton na obojí, nebo dva; fyzické žetony (laminovaná
  kolečka s QR, „vhodit“ do krabičky) vs. jen ve hře; kód (ne Z/Ž); cena a délka běhu. Nejdřív nanečisto.
- [ ] **Vzduch – co zbývá:** později okénko se zvětšeným kolem při foukání; případná verze bez nápovědy
  přes obrázkový ceník u kompresoru. Žeton viz výše.
- [ ] **Uzávěrka a výsledky:** přehled pro rodiče s historií po dnech (stránka jako `tisk.html`); tržba / kdo
  obsluhoval viz WISH.
- [ ] **Písmena (po fázi 4):** písmeno kategorie na štítcích a ve hře, úkoly „pípni zboží na M“, SPZ u stojanu.
  Pořadí obtížnosti úkolů: hláska na **začátku** slova → na **konci** → **uprostřed** (nejtěžší, jen jako výzva).
- [ ] **7 – Rozšíření z mapy:** příprava směny (drag & drop cen), uzávěrka a tržba, minihry za odměnu, QR kódy po bytě.

## TODO
- [ ] **Postupné doladění – auta se spotřebou** (rodič 2026-11-27, po nasazení vylepšení 2):
  - tempo spotřeby (`TABULKA_AUT`) – hráč nemá jen tankovat, musí stihnout i vzduch 🛞 a nákup 🛒.
    2026-11-28: spotřeba je teď podílem nádrže a rozvrh posílá auta na rezervu postupně. Dál ladit podle hraní.
  - odměny listiny 🏆 se s auty „rozpadnou“ (❤️ za benzín podle předvolby vs. nádrž auta) – nevadí, listina je jen
    závěrečná informace bez vlivu na průběh hry; ladit postupně.
- [ ] Otevřít hru na NB hráče (Linux, Firefox) – ověřit zobrazení a zvuk (průběžně po nasazení).
- [ ] Po příjezdu USB čtečky ověřit Code128 i QR (Bluetooth čtečka už funguje).
- [ ] **Před prvním tiskem štítků** projít s hráčem kategorie, písmena, obrázky a slabiky SPZ
  (README → Formát kódů, Pravidla jsou zákon). Do té doby hráči hru na Pages neukazovat.
- [ ] Obrázkový „Návod 1“ s pravidly hry (verzovaný – změna = nový návod s vyšším číslem).

## BUG
- 2026-11-27: Kód pípnutý **během animace odemykání dveří** (≈ 5 s po `K000`) se ztratí – banka ještě neběží a dveře
  už nic nepřijímají. Hráč, který hned pípne kartu, neuslyší nic. Návrh: dveře by kartu `K…` podržely a předaly bance.
- 2026-11-27 (testování): `vite preview` vrací 404 na skripty z prohlížeče (hlavička `Sec-Fetch-Dest: script`),
  curl bez ní 200 → headless test běží na dev serveru s `cacheDir` mimo Dropbox (konfigurace ve scratchpadu).

## FIX
- 2026-12-05: Dev server: Vite nemohl přejmenovat složku v `node_modules/.vite` (EBUSY) a hra se nenačetla.
  Mezipaměť přesunuta mimo Dropbox (`cacheDir` ve `vite.config.ts` → dočasná složka systému).

- 2026-11-30: Předvolba u kanystru šla nastavit na víc než 5 L (všimnul si hráč-tester). Nově strop = volná
  kapacita kanystru (`Predvolba.omez`, test v `pump.test.ts`). Hlášení „bargraf ukazuje plno“ chybou nebylo –
  kanystr byl opravdu plný (nepřelito do auta); základ bargrafu se navíc při stisku pistole bere z aktuálního obsahu.
  Kdyby plný kanystr hráče mátl: přidat nápovědu „nejdřív přelít“ (předvolba 0 → pistole se nespustí, bez vysvětlení).

## WISH
- **Výběr variant jako na skutečné benzince** (nápad rodiče, 2026-12-05) – nejdřív nanečisto (jídelní lístek):
  - 🌭 párek (druh a omáčka podle chuti) 6 teček, 🧃 pití 5, **set párek + pití 9** (zvlášť 11). Po klepnutí tři
    karty vedle sebe, každá jen se svou cenou – žádný součet ani „výhodné“, úsporu má hráč objevit sám. Zvlášť
    koupené se v košíku na set nepřepočítá a není to chyba. Set musí dát aspoň tolik ❤️ jako obě věci zvlášť.
  - 🍧 ledová tříšť: červená / modrá / oranžová, 1 / 3 / 5 dl = 2 / 4 / 6 (barva cenu nemění, velikost kelímku ano).
  - ☕ kávový automat s vlastní platbou kartou (jako vzduch 🛞): černá / lungo / cappuccino, M 3–5, L 5–7.
  - 🍩 donut – 3 druhy, 3 / 4 / 5. Drahá hračka 15–18 (téměř vyprázdní největší kartu).
  - Pozor: bez čtení (velikosti a druhy musí být poznat obrázkem, běžné emoji nestačí), jedno políčko / štítek
    na výrobek a výběr až po klepnutí nebo pípnutí, nic za 1 tečku.
- **Vlastní zboží z původních obalů** (nápad rodiče, 2026-11-28): hráč pípne čárový kód (EAN) na skutečném
  obalu (jogurt, sušenky …) a hra se zeptá, jestli je to nové zboží. Pak se vybere **regál/kategorie** a **cena**
  v logice hry (tečky, ceny podobné zboží ze stejné kategorie, pod limitem košíku 30). Zboží se uloží (localStorage)
  a příště pípnutí rovnou přidá do košíku.
  - Zakládá **hráč sám**.
  - Nové zboží **nenahrazuje** to stávající. Kdyby nahrazovalo, nové zboží za 4 tečky by například vytlačilo kávu.
    Zboží může být víc, omezené je jen zobrazení. Obchod proto dostane **3–4 prázdná políčka** na vlastní zboží.
    Až budou políčka plná, hráč sám smaže zboží, které nechce, a uvolněné políčko obsadí novým.
  - Obrázek bude **emoji**. Hráč vybere kategorii podle `codes.ts`: S sladkosti, P pití, J jídlo, H hračky,
    A autíčka. Hra mu pak nabídne několik **náhodných emoji z té kategorie** a hráč si jedno vybere.
  - Malá autíčka jako zboží jsou „angličáky“ (kategorie A). Nesmí to být auta, která mají ve hře vizitku se SPZ,
    na to dohlédne hráč sám. Angličák nemá vlastní čárový kód a nálepka by se na něj nevešla. Dostane proto
    **visačku s herním kódem** jako ostatní zboží v obchodě (`A00x`, tisk visaček). Vlastní zboží tedy půjde
    založit i z herního kódu, nejen z EAN.
  - Fotku kamerou nedělat kvůli výkonu slabého NB. Procesor hřeje, po omezení na 30 snímků/s méně, ale pořád.
  - ✅ **Čtečka EAN-13 přečte celý** (ověřeno 2026-11-28: TicTac `8 000500 164976` → `8000500164976`, bez mezer).
    Herní kódy mají 4 znaky (`codes.ts`), takže 13 číslic se od nich spolehlivě pozná. Dnes takový kód skončí
    jako `chyba`, tedy jako neznámý kód.
- **Výsledky po osobách LA / KE** (odloženo 2026-11-27 – zatím jedna společná listina; původní podrobný návrh v HISTORIE.md): body podle toho, kdo
  obsluhoval, vlastní služební karty, přidělování role benzináře hráčem (HISTORIE.md → Výsledky obsluhy).
- **Infografika dne** (nápad rodiče, 2026-11-22; finanční gramotnost): v uzávěrce malý obrázkový přehled,
  za co šly tečky (⛽ benzín, 🛞 vzduch, 🧃🍪 zboží) a kolik zbylo na kartách. Jedna z možných podob je stromová
  mapa (plochy podle útraty). Data jsou v deníku (`denik.ts`). Podobu dořešit s rodičem.
  Je to **přehled dne benzínky, ne hodnocení hráče**: nakupují zákazníci (auta), takže žádné „dobře/špatně utraceno“
  ani poučky o hospodaření (rozhodnutí rodiče).
- **Minihra na čekání – mini pexeso** (nápad rodiče; hráč pexeso umí): malé (ne 8 × 8, třeba 3 × 4), obrázky
  z benzínky (⛽ 🛞 🚗 💳 🧃 …). Hraje se, než benzínka otevře (viz Plán → Čekání zákazníka).
- **Státní svátek – zavřeno** (nápad rodiče): občas (náhodně / podle kalendáře) je svátek → na dveřích
  vlaječka ČR 🇨🇿, benzínka se neotevře. Zákazník odjede autem a za 2–3 minuty přijede znovu, pak hra pokračuje
  normálně. Hráč už ví, že vyvěšená vlajka = svátek a obchody jsou zavřené.
- Písmena hlasem při pípnutí zboží (jen první pípnutí kategorie za den?) a hlášení rezervy auta – odloženo 2026-11-27,
  rozhodne hráč (README → Hlas).
- Hádanka písmen: hlas řekne názvy 3 obrázků a zeptá se „Ve kterém slově slyšíš písmenko M?“ – odpověď klepnutím
  nebo pípnutím zboží. V obchodě (zboží = obrázky), nebo samostatná scéna s vlastní ikonou. Rozhodnout v dílně.
- NFC nálepky (NTAG) jako „přiložení karty“ na terminálu – jen Android.
- Phomemo D30 pro drobné štítky, které si hráč tiskne sám.
- Úrovně obtížnosti: tečky → tečky + číslice → slova.
- Po ustálení opakovaných postupů (přidat zboží, tisk archu, nová hlasová fráze) z nich udělat
  skutečné skilly `.claude/skills/<nazev>/SKILL.md` (+ pomocné skripty), spouštěné např. `/pridat-zbozi`.
  Ověřit, zda formát SKILL.md čtou i Codex a Gemini CLI; pokud ne, postup stručně popsat i v README.
- **Přečerpání karty** (nápad rodiče, zatím ne): jedno přečerpání ve stejné hodnotě. Jen kdyby se ukázalo, že
  100 teček na kartách je na kolo málo.

## Stav
- 2026-11-28 (uživatel + Claude): **Kanystr `LA888`** – z WISH do hry, protože je to nutnost: velké auto se nevejde
  na vlečku, takže při 0 nešlo natankovat (přišel na to hráč).
  - U stojanu se kanystr natankuje (5 L, platí se), na 🅿️ se pak `LA888` + SPZ přelije do auta s animací.
  - Kanystr je nakreslený (`kanystrIkona.ts`, emoji 🧴 vypadalo jako krém).
  **Spotřeba** = podíl nádrže za směnu (½ / ¾ / 1¼), protože LA-01 za celou hru na rezervu nedojelo. Stará auta se
  převedou sama (`pumpar.auta.verze`).
  **Rozvrh nádrží** v `noveKolo`: auta jdou na rezervu postupně po směně, ne 2–3 naráz. Rodič přijal, že se
  občas sejdou dvě. Testy 87 ✅, nasazeno. NB po 30 snímcích/s hřeje méně, ale pořád.
  **WISH vlastní zboží z obalů:** EAN pípnutý čtečkou, emoji, 3–4 políčka v obchodě. Čtečka EAN-13 přečte celý.
- 2026-11-30 (Claude): Hlas nasazen – 6 MP3 v `public/hlas/` (původně ležely ve `zvuk/`, hra je tam nehledala;
  `vite preview` navíc servíroval starý `dist/`, takže na novém buildu hlas hrál až po pushi). `zvuk/` v `.gitignore`.
  Opravena předvolba u kanystru (strop 5 L / volná kapacita). Smazány `gemini-*.js`, `gemini-*.md`, myšlenková mapa
  a `public/stara-verze.html` (hráč ji spouštěl jako `file:` a mátla ho; zůstává v historii gitu); README upraveno.
- 2026-12-05 (uživatel + Claude): Mezipaměť Vite mimo Dropbox (FIX). Zpětná vazba: hra běží, hráče baví části,
  kde hra mluví. **Úklid dokumentace:** sekce „🔒 Základy“ v README (bloky PROJSYS / AI), starší text do
  HISTORIE.md, platná rozhodnutí z plánu do README, pokyny jen v AGENTS.md (CLAUDE.md a GEMINI.md na něj odkazují).
