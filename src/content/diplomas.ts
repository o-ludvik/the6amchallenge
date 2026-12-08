export interface DiplomaDefinition {
  id: string;
  days: number;
  buttonLabel: string;
  formTitle: string;
  achievement: string;
  daysInWords: string;
  sealText: string;
}

export const DIPLOMAS: DiplomaDefinition[] = [
  {
    id: '10-days',
    days: 10,
    buttonLabel: 'Diplom za 10denní sérii',
    formTitle: 'Diplom za 10denní sérii',
    achievement: 'Desetidenní série',
    daysInWords: 'deset',
    sealText: '10 DNÍ',
  },
];
