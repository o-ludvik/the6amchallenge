import { GIFT, formatCzk } from './config';

export const SITE_TITLE = 'The 6am Challenge';
const gift = formatCzk(GIFT.amountCzk);

export const copy = {
  intro: 'Nemusíš dělat nic zvláštního. Prostě vstaň v šest a už si nelehej.',
  presetButton: 'Připravený rozvrh',
  customButton: 'Vlastní rozvrh',
  customCaption: `Zdarma · dobrovolný dar ${gift} potěší`,
  freezeButton: 'Zmrazit sérii',
  freezeCaption: `Zaspal/a jsi? Stává se. · dobrovolný dar ${gift} potěší`,
  giftButton: 'Poslat dar 🎁',
  giftCaption: `Líbí se ti výzva? Můžeš mi poslat dobrovolný dar ${gift}.`,

  menuFromToday: 'od dneška',
  comingSoon: 'Již brzy!',

  schedule: {
    modalTitle: (month: string) => `Připravený rozvrh — ${month}`,
    nameLabel: 'Jméno:',
    colDay: 'Den',
    colCheck: 'Vstal/a jsem v 6',
    printTip: 'Tip: v dialogu tisku zvol A4 a vypni „Záhlaví a zápatí“.',
  },

  print: 'Tisk…',
  close: 'Zavřít',
  ok: 'OK',
  cancel: 'Zrušit',
  closeAria: 'Zavřít',

  diploma: {
    intro: 'Gratulujeme, ranní ptáče! Na čí jméno bude diplom?',
    nameLabel: 'Jméno nebo přezdívka:',
    dateLabel: 'Datum dokončení:',
    create: 'Vytvořit diplom',
    modalTitle: 'Tvůj diplom',
    edit: 'Upravit údaje',
    errNameTitle: 'Chybí jméno',
    errName: 'Napiš své jméno nebo přezdívku.',
    errDateTitle: 'Chybí datum',
    errDate: 'Vyber den, kdy jsi sérii dokončil/a.',
    errFutureTitle: 'Cestovatel časem?',
    errFuture: 'Datum dokončení nemůže být v budoucnosti.',
    kicker: 'The 6am Challenge',
    heading: 'Diplom',
    certify: 'Tímto se uděluje',
    body: (achievement: string, daysInWords: string) => [
      `za úspěšné zvládnutí ${achievement.toLowerCase()}:`,
      `${daysInWords} rán po sobě s budíkem v 6:00`,
      'bez jediného návratu do postele.',
    ],
    awarded: (date: string) => `Uděleno dne ${date}`,
    signLeft: { name: 'Kohout', role: 'Vrchní budič' },
    signRight: { name: 'Slunce', role: 'Ředitel východu' },
    sealRing: 'THE 6AM CHALLENGE • RANNÍ PTÁČE • ',
  },

  gift: {
    questionTitle: 'Zvaž dobrovolný dar 🎁',
    isFree: (feature: string) => `${feature} je zdarma.`,
    question: `The 6am Challenge je malý projekt pro radost. Chceš mi poslat dobrovolný dar ${gift}?`,
    yes: 'Ano, pošlu dar 🎁',
    no: 'Ne, díky — pokračovat',
    qrTitle: 'Dobrovolný dar 🎁',
    qrLabel: 'QR Platba',
    qrAlt: 'QR kód pro dobrovolný dar',
    iban: 'Číslo účtu (IBAN):',
    amount: 'Částka:',
    message: 'Zpráva:',
    copyIban: 'Kopírovat',
    copied: 'Zkopírováno',
    copyManual: 'Označeno — zkopíruj pomocí Ctrl+C',
    scan: 'Naskenuj QR kód v aplikaci své banky. Díky moc! 🧡',
    mobileHint: 'Na mobilu: podrž QR kód a ulož ho, nebo zkopíruj číslo účtu.',
    sent: 'Dar jsem poslal/a 🎁',
    cancelInFlow: 'Nakonec ne — pokračovat',
    thanksTitle: 'Děkuju! 🧡',
    thanksText: 'Ať se ti ráno daří. Zítra v šest!',
    featureCustom: 'Vlastní rozvrh',
    featureFreeze: 'Zmrazení série',
  },

  footer: {
    line1: (year: number) => `The 6am Challenge · © ${year}`,
    line2: 'Žádné cookies. Žádné sledování. Nic se neukládá. Jen ty a tvůj budík.',
    contact: 'Kontakt:',
    legal: 'Informace o darech a soukromí',
    soundOn: 'Zvuky zapnuty',
    soundOff: 'Zvuky vypnuty',
  },
};
