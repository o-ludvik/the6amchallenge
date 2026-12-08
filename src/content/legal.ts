import { CONTACT_EMAIL, LEGAL_UPDATED, OPERATOR_NAME } from './config';

export type Part = string | { text: string; href: string };
export interface LegalSection {
  heading: string;
  paragraphs?: Part[][];
  items?: Part[][];
}

const email = { text: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` };
export const GITHUB_PRIVACY_URL =
  'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement';

export const legal = {
  pageTitle: 'Informace o darech a soukromí · The 6am Challenge',
  description: 'Jak fungují dobrovolné dary a proč The 6am Challenge nic neukládá ani nesleduje.',
  title: 'Informace o darech a soukromí',
  back: '← Zpět na výzvu',
  updated: `Aktualizováno: ${LEGAL_UPDATED}`,
  sections: [
    {
      heading: 'Kdo web provozuje',
      paragraphs: [
        [`The 6am Challenge provozuji jako soukromá osoba, pro radost: ${OPERATOR_NAME}.`],
        ['Kontakt: ', email, '. Nejde o podnikání ani o e-shop.'],
      ],
    },
    {
      heading: 'Dary jsou dobrovolné',
      items: [
        ['Všechny funkce webu jsou zdarma, ať dar pošleš, nebo ne.'],
        [
          'Dar posíláš dobrovolně a bez nároku na protiplnění. Nic tím nekupuješ a nevzniká žádná smlouva o koupi ani předplatné.',
        ],
        ['Web nijak neověřuje, jestli jsi dar poslal/a.'],
        [
          'Dar posíláš převodem ze své banky. Web neprovádí žádné platby a k tvým bankovním údajům nemá přístup.',
        ],
        ['Poslal/a jsi dar omylem nebo jinou částku? Napiš mi a peníze ti vrátím.'],
      ],
    },
    {
      heading: 'Soukromí',
      items: [
        [
          'Web nepoužívá cookies, analytiku ani žádné sledování a nic neukládá, ani v tvém prohlížeči.',
        ],
        [
          'Jméno na diplomu a vlastní sloupce rozvrhu zůstávají jen v tvém prohlížeči a po zavření okna zmizí. Nikam se neodesílají.',
        ],
        [
          'Web běží na GitHub Pages. GitHub jako poskytovatel hostingu může zpracovávat technické údaje (např. IP adresu) ve svých serverových záznamech. Více v ',
          { text: 'Prohlášení o ochraně osobních údajů GitHubu', href: GITHUB_PRIVACY_URL },
          '.',
        ],
        [
          'Když pošleš dar, uvidím ve výpisu z účtu tvé jméno, číslo účtu a zprávu pro příjemce, stejně jako u každého převodu. Tyto údaje nepoužívám k ničemu jinému, nikomu je nepředávám a nebudu tě přes ně kontaktovat.',
        ],
        ['Máš dotaz k údajům, které o tobě mám? Napiš na ', email, '.'],
      ],
    },
  ] satisfies LegalSection[],
};
