import { showMessageBox } from '../../components/messageBox';
import { copy } from '../../content/copy';
import { askForGift } from '../gift/gift';

export function open(): void {
  askForGift(copy.gift.featureFreeze, () => showMessageBox(copy.comingSoon));
}
