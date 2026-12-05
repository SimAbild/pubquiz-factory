import {useState} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import AverageRating from '@/components/shared/AverageRating';
import {QUIZZES_SHOWN_PER_CALENDAR_DAY} from '@/constants/quizzes';
import {getShortDayName} from '@/shared/logic/dateRules';
import {COLORS} from '@/shared/logic/themeConstants';
import {formatPrice, formatTime} from '@/utils/format';
import {getQuizTitle} from '@/utils/quizzes';

export default function CalendarDay({dayName, date, quizzes, ratingSummaries, isToday, onPressQuiz}) {
    const [isExpanded, setIsExpanded] = useState(false);
    const hiddenCount = quizzes.length - QUIZZES_SHOWN_PER_CALENDAR_DAY;
    const quizzesShown = isExpanded ? quizzes : quizzes.slice(0, QUIZZES_SHOWN_PER_CALENDAR_DAY);

    return (
        <View style={styles.day}>
            <View style={[styles.dateBadge, isToday && styles.todayBadge]}>
                <Text style={[styles.weekday, isToday && styles.todayText]}>{getShortDayName(dayName)}</Text>
                <Text style={[styles.dayNumber, isToday && styles.todayText]}>{date.getDate()}</Text>
            </View>
            <View style={styles.quizzes}>
                {quizzes.length === 0 && <Text style={styles.empty}>No quizzes added yet</Text>}
                {quizzesShown.map((quiz) => (
                    <Pressable key={quiz.id} style={styles.quizRow} onPress={() => onPressQuiz(quiz.id)}>
                        <Text style={styles.time}>{formatTime(quiz.startTime)}</Text>
                        <Text style={styles.title} numberOfLines={1}>{getQuizTitle(quiz)}</Text>
                        <AverageRating summary={ratingSummaries[quiz.id]} />
                        <Text style={styles.price}>{formatPrice(quiz.priceDkk)}</Text>
                    </Pressable>
                ))}
                {!isExpanded && hiddenCount > 0 && (
                    <Pressable onPress={() => setIsExpanded(true)}>
                        <Text style={styles.more}>+{hiddenCount} more</Text>
                    </Pressable>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    day: {flexDirection: 'row', gap: 14},
    dateBadge: {
        width: 54,
        alignItems: 'center',
        paddingVertical: 6,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: COLORS.border,
        backgroundColor: COLORS.surface,
        alignSelf: 'flex-start',
    },
    todayBadge: {backgroundColor: COLORS.primary, borderColor: COLORS.primary},
    weekday: {fontSize: 12, fontWeight: '500', color: COLORS.text},
    dayNumber: {fontSize: 18, fontWeight: '700', color: COLORS.text},
    todayText: {color: COLORS.onPrimary},
    quizzes: {flex: 1, gap: 12, paddingTop: 4},
    empty: {fontSize: 14, color: COLORS.mutedText},
    quizRow: {flexDirection: 'row', alignItems: 'center', gap: 10},
    time: {width: 44, fontSize: 14, fontWeight: '600', color: COLORS.primary},
    title: {flex: 1, fontSize: 14, color: COLORS.text},
    price: {width: 52, textAlign: 'right', fontSize: 14, color: COLORS.mutedText},
    more: {fontSize: 13, fontWeight: '600', color: COLORS.primary},
});
