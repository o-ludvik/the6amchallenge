import { copy } from '../../content/copy';
import { askForGift } from '../gift/gift';

export function open(): void {
  askForGift(
    copy.gift.featureCustom,
    () => void import('../custom/builder').then((m) => m.openCustomSchedule()),
  );
}
