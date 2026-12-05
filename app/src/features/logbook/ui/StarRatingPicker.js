import {Pressable, StyleSheet, Text, View} from 'react-native';
import {RATING_VALUES} from '@/features/quizzes/logic/quizConstants';
import {COLORS} from '@/shared/logic/themeConstants';

export default function StarRatingPicker({rating, onChangeRating}) {
    return (
        <View style={styles.row}>
            {RATING_VALUES.map((value) => (
                <Pressable
                    key={value}
                    style={styles.star}
                    onPress={() => onChangeRating(value)}
                    accessibilityLabel={`${value} of ${RATING_VALUES.length} stars`}
                >
                    <Text style={isFilled(value, rating) ? styles.filledStar : styles.emptyStar}>
                        {isFilled(value, rating) ? '★' : '☆'}
                    </Text>
                </Pressable>
            ))}
        </View>
    );
}

function isFilled(value, rating) {
    return rating !== null && value <= rating;
}

const styles = StyleSheet.create({
    row: {flexDirection: 'row', gap: 8},
    star: {
        width: 48,
        height: 48,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 10,
        backgroundColor: COLORS.surface,
        alignItems: 'center',
        justifyContent: 'center',
    },
    filledStar: {fontSize: 24, color: COLORS.primary},
    emptyStar: {fontSize: 24, color: COLORS.mutedText},
});
