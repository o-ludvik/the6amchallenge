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
    buttonLabel: '10 days streak diploma',
    formTitle: '10 days streak diploma',
    achievement: 'The 10-Day Streak',
    daysInWords: 'ten',
    sealText: '10 DAYS',
  },
];
