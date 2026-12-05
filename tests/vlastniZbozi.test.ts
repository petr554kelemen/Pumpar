import { test } from 'node:test';
import assert from 'node:assert/strict';
import { jeEan, parseCode } from '../src/services/codes.ts';
import {
  KATEGORIE_VLASTNIHO,
  KLIC_VLASTNIHO_ZBOZI,
  lzeZalozitZHernihoKodu,
  NABIDKA_EMOJI,
  POCET_MIST,
  type Uloziste,
  VlastniZbozi,
  naZbozi,
  nabidkaCen,
  nahodneEmoji,
  srdickaProCenu,
} from '../src/services/vlastniZbozi.ts';
import { vysledkyDne } from '../src/services/vysledky.ts';

function pametoveUloziste(): Uloziste & { data: Map<string, string> } {
  const data = new Map<string, string>();
  return { data, getItem: (k) => data.get(k) ?? null, setItem: (k, v) => void data.set(k, v) };
}

test('EAN: čárový kód z obalu se pozná podle kontrolního čísla', () => {
  for (const kod of ['8000500164976', '96385074', '036000291452']) assert.equal(parseCode(kod).druh, 'ean', kod);
  assert.equal(jeEan('8000500164977'), false, 'špatné kontrolní číslo = chybné čtení');
  assert.equal(parseCode('8000500164977').druh, 'chyba');
  assert.equal(jeEan('1111'), false);
  assert.equal(parseCode('9200').druh, 'rodic');
});

test('Vlastní zboží: z neznámého herního kódu jen angličáci, jinak chyba', () => {
  assert.equal(lzeZalozitZHernihoKodu('A'), true);
  for (const p of ['S', 'P', 'J', 'H', 'M']) assert.equal(lzeZalozitZHernihoKodu(p), false, p);
});

test('Vlastní zboží: ukládá se, zabírá místa a při plných místech se nahrazuje vybrané', () => {
  const u = pametoveUloziste();
  const v = new VlastniZbozi(u);
  for (let i = 0; i < POCET_MIST; i++) {
    assert.equal(v.volneMisto(), i);
    assert.ok(v.pridej({ kod: `A00${i + 2}`, kategorie: 'A', emoji: '🚗', cena: 8 }, i));
  }
  assert.equal(v.volneMisto(), null);
  assert.ok(v.pridej({ kod: '8000500164976', kategorie: 'S', emoji: '🍬', cena: 2 }, 1));
  assert.equal(v.najdi('A003'), undefined, 'zboží na vybraném místě je pryč');
  assert.equal(v.najdi('8000500164976')?.misto, 1);
  assert.equal(new VlastniZbozi(u).seznam().length, POCET_MIST, 'přežije obnovení stránky');
  assert.equal(v.smaz('a002'), true);
  assert.equal(v.smaz('A002'), false);
  assert.equal(v.volneMisto(), 0);
});

test('Vlastní zboží: stejný kód podruhé, cena 1 ani místo navíc neprojdou; poškozená data nevadí', () => {
  const u = pametoveUloziste();
  const v = new VlastniZbozi(u);
  const zbozi = { kod: 'S050', kategorie: 'S', emoji: '🍬', cena: 3 } as const;
  assert.ok(v.pridej(zbozi, 0));
  assert.equal(v.pridej(zbozi, 1), null);
  assert.equal(v.pridej({ ...zbozi, kod: 'S051', cena: 1 }, 1), null);
  assert.equal(v.pridej({ ...zbozi, kod: 'S052' }, POCET_MIST), null);
  u.data.set(KLIC_VLASTNIHO_ZBOZI, '{rozbité');
  assert.deepEqual(v.seznam(), []);
  u.data.set(KLIC_VLASTNIHO_ZBOZI, '[null, {"kod": 5}]');
  assert.deepEqual(v.seznam(), []);
});

test('Vlastní zboží: nabídka cen (od 2 teček) a různých obrázků', () => {
  for (const k of KATEGORIE_VLASTNIHO) {
    assert.ok(nabidkaCen(k).every((c) => c >= 2 && c <= 20), k);
    assert.equal(new Set(NABIDKA_EMOJI[k]).size, NABIDKA_EMOJI[k].length, k);
    assert.equal(new Set(nahodneEmoji(k, 6)).size, 6, k);
  }
  assert.equal(srdickaProCenu(2), 1);
  assert.equal(srdickaProCenu(9), 5);
  assert.equal(naZbozi({ kod: 'S050', kategorie: 'S', emoji: '🍬', cena: 4, misto: 0 }).srdicka, 2);
});

test('Listina: smazané vlastní zboží zůstane v dřívějším nákupu (obrázek i srdíčka)', () => {
  const listina = vysledkyDne(
    [
      {
        druh: 'prodej',
        cas: '2026-12-05T10:00:00Z',
        den: 1,
        denId: 7,
        zbozi: ['8000500164976', 'S001'],
        popis: [
          { emoji: '🍬', srdicka: 2 },
          { emoji: '🍪', srdicka: 1 },
        ],
        tecky: 6,
        karta: 'K004',
        hodnotaKarty: 10,
        zbytek: 4,
      },
    ],
    7,
  );
  assert.deepEqual(listina.radky[0]?.co, ['🍬', '🍪']);
  assert.equal(listina.srdicka, 3);
});
