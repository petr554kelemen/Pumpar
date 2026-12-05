import Phaser from 'phaser';
import * as beep from '../services/beep.ts';
import { CATEGORIES } from '../services/codes.ts';
import {
  KATEGORIE_VLASTNIHO,
  type KategorieVlastniho,
  type UlozeneZbozi,
  nabidkaCen,
  nahodneEmoji,
} from '../services/vlastniZbozi.ts';

const FONT = 'Arial, Helvetica, sans-serif';
const ZLUTA = 0xf1c40f;
const D = 60; // hloubka dialogu (nad scénou i navigací)
const STRED = { x: 640, y: 380 } as const;

/** Co hráč založil. `misto` = místo na regálu (volné, nebo vybrané ke smazání, je-li plno). */
export interface VysledekNovehoZbozi {
  kategorie: KategorieVlastniho;
  emoji: string;
  cena: number;
  misto: number;
}

export interface NoveZboziVstup {
  /** Předvolená kategorie (herní kód `A002` ji prozradí); u čárového kódu z obalu se hráč ptá. */
  kategorie?: KategorieVlastniho;
  /** Jsou-li všechna místa plná, hráč vybere, které zboží se smaže (jeho místo se obsadí novým). */
  plna?: readonly UlozeneZbozi[];
  /** Volné místo (když není plno). */
  volneMisto: number | null;
}

// Dialog „nové zboží“ (WISH Vlastní zboží z původních obalů): bez textu, jen obrázky a tečky – hráč nečte.
// Kroky: [plno → které smazat] → [kategorie] → obrázek (náhodná nabídka z kategorie) → cena (tečky).
// ↩️ kdykoli zavře dialog beze změny.
export class NoveZboziDialog {
  private readonly stale: Phaser.GameObjects.GameObject[] = [];
  private krok: Phaser.GameObjects.GameObject[] = [];
  private kategorie: KategorieVlastniho | undefined;
  private misto: number | null;
  private emoji = '';
  private zavreno = false;
  private readonly scene: Phaser.Scene;
  private readonly vstup: NoveZboziVstup;
  private readonly hotovo: (v: VysledekNovehoZbozi) => void;
  private readonly zrusit: () => void;

  constructor(
    scene: Phaser.Scene,
    vstup: NoveZboziVstup,
    hotovo: (v: VysledekNovehoZbozi) => void,
    zrusit: () => void,
  ) {
    this.scene = scene;
    this.vstup = vstup;
    this.hotovo = hotovo;
    this.zrusit = zrusit;
    this.kategorie = vstup.kategorie;
    this.misto = vstup.volneMisto;
    // Zakrytí scény (pohlcuje klepnutí i na navigaci pod dialogem).
    const zavesa = scene.add.rectangle(640, 360, 1280, 720, 0x000000, 0.72).setDepth(D).setInteractive();
    const panel = scene.add.rectangle(STRED.x, STRED.y, 1000, 560, 0x2c3540).setDepth(D).setStrokeStyle(5, 0x4a5563);
    const zpet = scene.add
      .text(190, 125, '↩️', { fontSize: '56px', backgroundColor: '#37404c', padding: { x: 10, y: 6 } })
      .setOrigin(0.5)
      .setDepth(D + 5)
      .setName('novy_zpet')
      .setInteractive({ useHandCursor: true });
    zpet.on('pointerdown', () => this.zavriZrusit());
    this.stale.push(zavesa, panel, zpet);
    this.dalsiKrok();
  }

  /** Zavře dialog (bez volání zpětných vazeb). */
  zavri(): void {
    this.zavreno = true;
    this.krok.forEach((o) => o.destroy());
    this.stale.forEach((o) => o.destroy());
    this.krok = [];
  }

  private zavriZrusit(): void {
    if (this.zavreno) return;
    beep.tick(400, 0.06);
    this.zavri();
    this.zrusit();
  }

  private dalsiKrok(): void {
    this.krok.forEach((o) => o.destroy());
    this.krok = [];
    if (this.misto === null) this.krokMisto();
    else if (!this.kategorie) this.krokKategorie();
    else if (!this.emoji) this.krokEmoji(this.kategorie);
    else this.krokCena(this.kategorie);
  }

  // ---------- kroky ----------

  /** Plno: hráč klepne na zboží, které se smaže (nahradí ho nové). */
  private krokMisto(): void {
    this.hlavicka('🗑️');
    const plna = this.vstup.plna ?? [];
    plna.forEach((u, i) => {
      const x = STRED.x + (i - (plna.length - 1) / 2) * 230;
      this.tlacitko(x, STRED.y + 10, 210, 220, `novy_smazat_${i + 1}`, [
        this.text(0, -55, u.emoji, 84),
        this.text(0, 20, String(u.cena), 44, '#f1c40f'),
        ...this.tecky(u.cena, 0, 62, 6, 17, 6),
      ], () => {
        this.misto = u.misto;
        beep.tick(500, 0.08);
        this.dalsiKrok();
      });
    });
  }

  /** Kategorie podle písmena (hráč se tak učí písmena): 🍭 S, 🧃 P, 🌭 J, 🧸 H, 🏎️ A. */
  private krokKategorie(): void {
    this.hlavicka('🏷️');
    KATEGORIE_VLASTNIHO.forEach((p, i) => {
      const x = STRED.x + (i - (KATEGORIE_VLASTNIHO.length - 1) / 2) * 190;
      this.tlacitko(x, STRED.y + 10, 170, 230, `novy_kategorie_${p}`, [
        this.text(0, -40, CATEGORIES[p].emoji, 92),
        this.text(0, 62, p, 64, '#f1c40f', true),
      ], () => {
        this.kategorie = p;
        beep.tick(700, 0.08);
        this.dalsiKrok();
      });
    });
  }

  /** Náhodných 6 obrázků z kategorie (🔄 = jiné). */
  private krokEmoji(k: KategorieVlastniho): void {
    this.hlavicka(CATEGORIES[k].emoji);
    const nabidka = nahodneEmoji(k, 6);
    nabidka.forEach((e, i) => {
      const x = STRED.x + ((i % 3) - 1) * 230;
      const y = 300 + Math.floor(i / 3) * 190;
      this.tlacitko(x, y, 210, 170, `novy_emoji_${i + 1}`, [this.text(0, 0, e, 96)], () => {
        this.emoji = e;
        beep.tick(800, 0.08);
        this.dalsiKrok();
      });
    });
    const jine = this.scene.add
      .text(1075, 125, '🔄', { fontSize: '56px', backgroundColor: '#37404c', padding: { x: 10, y: 6 } })
      .setOrigin(0.5)
      .setDepth(D + 5)
      .setName('novy_jine')
      .setInteractive({ useHandCursor: true });
    jine.on('pointerdown', () => {
      beep.tick(600, 0.05);
      this.dalsiKrok();
    });
    this.krok.push(jine);
  }

  /** Cena tečkami – hra nabízí ceny podobné zboží z kategorie. */
  private krokCena(k: KategorieVlastniho): void {
    this.hlavicka(this.emoji);
    const ceny = nabidkaCen(k);
    ceny.forEach((cena, i) => {
      const x = STRED.x + (i - (ceny.length - 1) / 2) * 180;
      this.tlacitko(x, STRED.y + 30, 165, 260, `novy_cena_${cena}`, [
        this.text(0, -85, String(cena), 56, '#f1c40f', true),
        ...this.tecky(cena, 0, -25, 4, 24, 8),
      ], () => this.dokonci(k, cena));
    });
  }

  private dokonci(kategorie: KategorieVlastniho, cena: number): void {
    if (this.zavreno || this.misto === null) return;
    const vysledek: VysledekNovehoZbozi = { kategorie, emoji: this.emoji, cena, misto: this.misto };
    this.zavri();
    this.hotovo(vysledek);
  }

  // ---------- kreslení ----------

  private hlavicka(emoji: string): void {
    this.krok.push(this.text(STRED.x, 135, emoji, 84, undefined, false, true));
  }

  /** Text relativně ke středu tlačítka (nebo absolutně, je-li `absolutne`). */
  private text(x: number, y: number, t: string, velikost: number, barva?: string, tucne = false, absolutne = false) {
    const o = this.scene.add
      .text(x, y, t, {
        fontFamily: FONT,
        fontSize: `${velikost}px`,
        ...(barva ? { color: barva } : {}),
        ...(tucne ? { fontStyle: 'bold' } : {}),
        padding: { x: 6, y: 10 },
      })
      .setOrigin(0.5);
    if (absolutne) o.setDepth(D + 2);
    return o;
  }

  /** Tečky cen: `perRow` v řadě, vystředěné okolo `cx`, první řada na `y`. */
  private tecky(n: number, cx: number, y: number, perRow: number, krok: number, r: number) {
    return Array.from({ length: n }, (_, i) => {
      const vRade = Math.min(perRow, n - Math.floor(i / perRow) * perRow);
      const x = cx + ((i % perRow) - (vRade - 1) / 2) * krok;
      return this.scene.add.circle(x, y + Math.floor(i / perRow) * krok, r, ZLUTA).setStrokeStyle(2, 0xfef9e7);
    });
  }

  private tlacitko(
    x: number,
    y: number,
    w: number,
    h: number,
    jmeno: string,
    obsah: Phaser.GameObjects.GameObject[],
    akce: () => void,
  ): void {
    const pozadi = this.scene.add.rectangle(0, 0, w, h, 0x34495e).setStrokeStyle(4, 0x5d6d7e);
    const obal = this.scene.add.container(x, y, [pozadi, ...obsah]).setDepth(D + 2).setName(jmeno);
    pozadi.setInteractive({ useHandCursor: true });
    pozadi.on('pointerdown', akce);
    this.krok.push(obal);
  }
}
