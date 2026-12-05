import {WINNING_PLACEMENT} from '@/features/logbook/logic/logbookConstants';
import {TAG_COLORS} from '@/shared/logic/tagColors';

export function getPlacementColors(placement) {
    return placement === WINNING_PLACEMENT ? TAG_COLORS.yellow : TAG_COLORS.neutral;
}
