import { PRICE_CUSTOM_SCHEDULE_EUR, PRICE_STREAK_FREEZE_EUR, formatPrice } from './config';

export const SITE_TITLE = 'The 6am Challenge';

export const copy = {
  intro: "You don't have to do anything. Just wake up at 6 and don't go back to sleep.",
  presetButton: 'Preset schedule',
  customButton: 'Custom schedule',
  customCaption: `Creating a custom schedule costs ${formatPrice(PRICE_CUSTOM_SCHEDULE_EUR)}`,
  freezeButton: 'Buy a streak freeze',
  freezeCaption: `A streak freeze costs ${formatPrice(PRICE_STREAK_FREEZE_EUR)}`,

  menuFromToday: 'from today',

  schedule: {
    modalTitle: (month: string) => `Preset schedule — ${month}`,
    nameLabel: 'Name:',
    colDay: 'Day',
    colCheck: 'Woken up at six',
    printTip: 'Tip: in the print dialog choose A4 and turn off "Headers and footers".',
  },

  print: 'Print…',
  close: 'Close',
  ok: 'OK',
  cancel: 'Cancel',
  closeAria: 'Close',

  diploma: {
    intro: 'Congratulations, early riser! Who gets the diploma?',
    nameLabel: 'Your name or nickname:',
    dateLabel: 'Date of completion:',
    create: 'Create diploma',
    modalTitle: 'Your diploma',
    edit: 'Edit details',
    errNameTitle: 'Name required',
    errName: 'Please type your name or nickname.',
    errDateTitle: 'Date required',
    errDate: 'Please pick the day you completed your streak.',
    errFutureTitle: 'Time traveller?',
    errFuture: "The completion date can't be in the future.",
    kicker: 'The 6am Challenge',
    heading: 'Diploma',
    certify: 'This is to certify that',
    body: (daysInWords: string) => [
      "has risen at six o'clock in the morning",
      `for ${daysInWords} consecutive days, without once returning to sleep,`,
      'and is hereby awarded the honour of',
    ],
    awarded: (date: string) => `Awarded on ${date}`,
    signLeft: { name: 'The Rooster', role: 'Chief Wake-Up Officer' },
    signRight: { name: 'The Sun', role: 'Head of Sunrise' },
    sealRing: 'THE 6AM CHALLENGE • EARLY RISER • ',
  },

  comingSoon: {
    custom:
      'Custom schedules are coming soon. Until then, grab a preset schedule and get up at six!',
    freeze: 'Streak freezes are coming soon. Until then, no excuses: see you at six!',
  },

  footer: {
    line1: (year: number) => `The 6am Challenge · © ${year}`,
    line2: 'No cookies. No tracking. Nothing stored. Just you and your alarm clock.',
    contact: 'Contact:',
    legal: 'Terms & Privacy (coming soon)',
    soundOn: 'Sounds on',
    soundOff: 'Sounds off',
  },
};
