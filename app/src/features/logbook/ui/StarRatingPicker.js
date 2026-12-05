import {Pressable, StyleSheet, Text, View} from 'react-native';
import {RATING_VALUES} from '@/features/quizzes/logic/ratingConstants';
import {COLORS} from '@/shared/logic/themeConstants';

export default function StarRatingPicker({rating, onChangeRating}) {
    return (
        <View style={styles.row}>
            {RATING_VALUES.map((starValue) => (
                <Pressable
                    key={starValue}
                    style={styles.star}
                    onPress={() => onChangeRating(starValue)}
                    accessibilityLabel={`${starValue} of ${RATING_VALUES.length} stars`}
                >
                    <Text style={isStarFilled(starValue, rating) ? styles.filledStar : styles.emptyStar}>
                        {isStarFilled(starValue, rating) ? '★' : '☆'}
                    </Text>
                </Pressable>
            ))}
        </View>
    );
}

function isStarFilled(starValue, rating) {
    return rating !== null && starValue <= rating;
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
