import { copy } from '../../content/copy';
import { askForGift } from '../gift/gift';

export function open(): void {
  askForGift(
    copy.gift.featureFreeze,
    () => void import('../freeze/freeze').then((m) => m.openFreeze()),
  );
}
