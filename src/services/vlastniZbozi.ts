// Vlastní zboží (WISH „Vlastní zboží z původních obalů“, nápad rodiče 2026-11-28): hráč pípne čárový kód (EAN)
// skutečného obalu – nebo visačku angličáka, kterou obchod nezná (např. `A002`) – a sám založí nové
// zboží: vybere kategorii, obrázek (emoji z nabídky) a cenu. Zboží se uloží v prohlížeči (localStorage) a příště
// ho pípnutí rovnou přidá do košíku. Obchod má jen několik prázdných míst (`POCET_MIST`); nové zboží
// **nenahrazuje** stávající, až při plných místech hráč sám vybere, které smaže. Bez závislosti na Phaseru.

import { CATEGORIES, type CategoryLetter } from './codes.ts';
import type { Zbozi } from './katalog.ts';

/** Kolik míst na vlastní zboží má obchod (3–4 podle přání). */
export const POCET_MIST = 4;

/** Kategorie, do kterých hráč může zboží zařadit (hračky/jídlo/pití/sladkosti/autíčka). */
export const KATEGORIE_VLASTNIHO = ['S', 'P', 'J', 'H', 'A'] as const satisfies readonly CategoryLetter[];
export type KategorieVlastniho = (typeof KATEGORIE_VLASTNIHO)[number];

/**
 * Smí neznámý herní kód zboží založit nové zboží? Jen angličáci (kategorie A) – nemají vlastní čárový kód.
 * Ostatní neznámé herní kódy (překlep, cizí štítek) jsou dál chyba ❌ (rozhodnutí rodiče 2026-12-05).
 */
export function lzeZalozitZHernihoKodu(pismeno: string): pismeno is 'A' {
  return pismeno === 'A';
}

export function jeKategorieVlastniho(p: string): p is KategorieVlastniho {
  return (KATEGORIE_VLASTNIHO as readonly string[]).includes(p);
}

/** Obrázky, ze kterých hra nabídne několik náhodných (hráč z nich vybere jeden). */
export const NABIDKA_EMOJI: Readonly<Record<KategorieVlastniho, readonly string[]>> = {
  S: ['🍬', '🍭', '🍫', '🍩', '🍰', '🧁', '🍪', '🍦', '🍨', '🍮', '🥧', '🍡'],
  P: ['🥤', '🧃', '🥛', '🍼', '☕', '🍵', '🧋', '🍹', '🥥', '💧'],
  J: ['🍎', '🍌', '🥕', '🍞', '🥨', '🧀', '🍕', '🍔', '🥪', '🍇', '🥐', '🍓'],
  H: ['🧸', '⚽', '🪀', '🎲', '🪁', '🧩', '🪆', '🎈', '🥁', '🛝', '🎺', '🪃'],
  A: ['🚗', '🚕', '🚙', '🚓', '🚒', '🚑', '🚜', '🚌', '🏎️', '🛻', '🚚', '🚐'],
};

/**
 * Ceny (v tečkách), které hra nabídne pro kategorii – podobné stávajícímu zboží (🍪 2, 🍦 3, ☕ 4, 🧃 5, 🌭 6,
 * 🏎️ 9). Nejméně 2: zboží za 1 tečku se nepřidává (README → Výsledková listina, hvězdy za dočerpání karty).
 * Nejvýš 12, aby se do košíku (limit 30) vešlo víc kusů. Návrh do dílny ✏️.
 */
export const CENY_KATEGORIE: Readonly<Record<KategorieVlastniho, { min: number; max: number }>> = {
  S: { min: 2, max: 4 },
  P: { min: 3, max: 6 },
  J: { min: 4, max: 8 },
  H: { min: 5, max: 9 },
  A: { min: 8, max: 12 },
};

/** Ceny nabízené hráči pro kategorii (vzestupně). */
export function nabidkaCen(k: KategorieVlastniho): number[] {
  const { min, max } = CENY_KATEGORIE[k];
  return Array.from({ length: max - min + 1 }, (_, i) => min + i);
}

/** Srdíčka ❤️ za prodej: rostou rychleji než cena, jako u zboží z katalogu (🍪 2 → 1 … 🏎️ 9 → 5). */
export function srdickaProCenu(cena: number): number {
  if (cena <= 3) return 1;
  if (cena <= 5) return 2;
  if (cena <= 8) return 3;
  return 5;
}

/** Zboží tak, jak se ukládá. `kod` = EAN (číslice) nebo herní kód (např. `A002`). */
export interface UlozeneZbozi {
  kod: string;
  kategorie: KategorieVlastniho;
  emoji: string;
  cena: number;
  /** Číslo místa 0 až `POCET_MIST − 1` (poloha na regálu). */
  misto: number;
}

/** Úložiště jako localStorage (v testech náhrada v paměti). */
export interface Uloziste {
  getItem(klic: string): string | null;
  setItem(klic: string, hodnota: string): void;
}

export const KLIC_VLASTNIHO_ZBOZI = 'pumpar.vlastniZbozi';

/** Z uloženého záznamu zboží do košíku (stejný tvar jako zboží z katalogu). */
export function naZbozi(u: UlozeneZbozi): Zbozi {
  return {
    kod: u.kod,
    nazev: CATEGORIES[u.kategorie].nazev,
    emoji: u.emoji,
    cena: u.cena,
    srdicka: srdickaProCenu(u.cena),
  };
}

function jeUlozene(v: unknown): v is UlozeneZbozi {
  if (typeof v !== 'object' || v === null) return false;
  const o = v as Record<string, unknown>;
  return (
    typeof o['kod'] === 'string' &&
    o['kod'] !== '' &&
    typeof o['kategorie'] === 'string' &&
    jeKategorieVlastniho(o['kategorie']) &&
    typeof o['emoji'] === 'string' &&
    o['emoji'] !== '' &&
    typeof o['cena'] === 'number' &&
    Number.isInteger(o['cena']) &&
    o['cena'] >= 2 &&
    o['cena'] <= 30 &&
    typeof o['misto'] === 'number' &&
    Number.isInteger(o['misto']) &&
    o['misto'] >= 0 &&
    o['misto'] < POCET_MIST
  );
}

export class VlastniZbozi {
  private readonly uloziste: Uloziste | null;

  constructor(uloziste: Uloziste | null) {
    this.uloziste = uloziste;
  }

  /** Uložené zboží podle místa (poškozená data se ignorují, dvě zboží na jednom místě = druhé vypadne). */
  seznam(): UlozeneZbozi[] {
    let surove: unknown;
    try {
      surove = JSON.parse(this.uloziste?.getItem(KLIC_VLASTNIHO_ZBOZI) ?? '[]');
    } catch {
      return [];
    }
    if (!Array.isArray(surove)) return [];
    const mista = new Set<number>();
    const kody = new Set<string>();
    const vysledek: UlozeneZbozi[] = [];
    for (const v of surove) {
      if (!jeUlozene(v) || mista.has(v.misto) || kody.has(v.kod)) continue;
      mista.add(v.misto);
      kody.add(v.kod);
      vysledek.push({ kod: v.kod, kategorie: v.kategorie, emoji: v.emoji, cena: v.cena, misto: v.misto });
    }
    return vysledek.sort((a, b) => a.misto - b.misto);
  }

  najdi(kod: string): UlozeneZbozi | undefined {
    const k = kod.trim().toUpperCase();
    return this.seznam().find((z) => z.kod === k);
  }

  /** Nejnižší volné místo, nebo null, jsou-li všechna plná. */
  volneMisto(): number | null {
    const obsazena = new Set(this.seznam().map((z) => z.misto));
    for (let i = 0; i < POCET_MIST; i++) if (!obsazena.has(i)) return i;
    return null;
  }

  /**
   * Uloží nové zboží na `misto` (hráč při plných místech vybral, které smazat – staré zboží na tom místě
   * se přepíše). Vrací uložené zboží, nebo null, když je zboží neplatné / kód už existuje.
   */
  pridej(nove: Omit<UlozeneZbozi, 'misto'>, misto: number): UlozeneZbozi | null {
    const kod = nove.kod.trim().toUpperCase();
    const zaznam: UlozeneZbozi = { ...nove, kod, misto };
    if (!jeUlozene(zaznam) || this.najdi(kod)) return null;
    const ostatni = this.seznam().filter((z) => z.misto !== misto);
    this.uloz([...ostatni, zaznam]);
    return zaznam;
  }

  smaz(kod: string): boolean {
    const k = kod.trim().toUpperCase();
    const zbyva = this.seznam().filter((z) => z.kod !== k);
    if (zbyva.length === this.seznam().length) return false;
    this.uloz(zbyva);
    return true;
  }

  private uloz(seznam: UlozeneZbozi[]): void {
    try {
      this.uloziste?.setItem(KLIC_VLASTNIHO_ZBOZI, JSON.stringify(seznam));
    } catch {
      // Plné / zakázané úložiště: hra běží dál, zboží se jen nepamatuje.
    }
  }
}

let instance: VlastniZbozi | undefined;

/** Sdílená instance hry (localStorage; mimo prohlížeč bez ukládání). */
export function vlastniZbozi(): VlastniZbozi {
  instance ??= new VlastniZbozi(typeof localStorage === 'undefined' ? null : localStorage);
  return instance;
}

/** Zboží z nabídky `n` náhodných obrázků kategorie (každý nejvýš jednou). */
export function nahodneEmoji(k: KategorieVlastniho, n: number, nahoda: () => number = Math.random): string[] {
  const zasobnik = [...NABIDKA_EMOJI[k]];
  const vybrane: string[] = [];
  while (vybrane.length < n && zasobnik.length > 0) {
    const i = Math.min(zasobnik.length - 1, Math.floor(nahoda() * zasobnik.length));
    vybrane.push(...zasobnik.splice(i, 1));
  }
  return vybrane;
}
