import {Pressable, StyleSheet, Text} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {formatMonthAndYear} from '@/shared/logic/dateFormatting';
import {COLORS} from '@/shared/logic/themeConstants';
import Card from '@/shared/ui/Card';

const ARROW_SIZE = 20;

export default function MonthHeader({visibleMonth, isPreviousDisabled, onPrevious, onNext}) {
    return (
        <Card style={styles.header}>
            <Pressable onPress={onPrevious} disabled={isPreviousDisabled} accessibilityLabel="Previous month">
                <Ionicons
                    name="chevron-back"
                    size={ARROW_SIZE}
                    color={isPreviousDisabled ? COLORS.border : COLORS.primary}
                />
            </Pressable>
            <Text style={styles.month}>{formatMonthAndYear(visibleMonth)}</Text>
            <Pressable onPress={onNext} accessibilityLabel="Next month">
                <Ionicons name="chevron-forward" size={ARROW_SIZE} color={COLORS.primary} />
            </Pressable>
        </Card>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 12,
    },
    month: {fontSize: 16, fontWeight: '600', color: COLORS.text},
});
