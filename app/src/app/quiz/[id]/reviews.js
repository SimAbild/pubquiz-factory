import {FlatList, StyleSheet, Text, View} from 'react-native';
import {router, useLocalSearchParams} from 'expo-router';
import {COLORS} from '../../../constants/colors';
import {SCREEN_PADDING} from '../../../constants/layout';
import useRatings from '../../../hooks/useRatings';
import {formatCount} from '../../../utils/format';
import {getRatingsForQuiz, getReviews, summarizeRatings} from '../../../utils/ratings';
import {getLogQuizRouteForQuiz} from '../../../utils/routes';
import Button from '../../../components/shared/Button';
import RatingSummaryLine from '../../../components/shared/RatingSummaryLine';
import ScreenTitle from '../../../components/shared/ScreenTitle';
import ReviewCard from '../../../components/reviews/ReviewCard';

export default function ReviewsScreen() {
    const {id} = useLocalSearchParams();
    const ratings = useRatings();
    const quizRatings = getRatingsForQuiz(ratings, id);
    const reviews = getReviews(quizRatings);
    const ratingSummary = summarizeRatings(quizRatings);

    return (
        <View style={styles.screen}>
            <FlatList
                data={reviews}
                keyExtractor={(review) => review.id}
                contentContainerStyle={styles.list}
                ListHeaderComponent={
                    <View style={styles.header}>
                        <ScreenTitle title="Reviews" />
                        <RatingSummaryLine
                            summary={ratingSummary}
                            description={`${formatCount(ratingSummary.count, 'rating', 'ratings')}, ${reviews.length} with a review`}
                        />
                    </View>
                }
                renderItem={({item}) => <ReviewCard review={item} />}
                ListEmptyComponent={<Text style={styles.empty}>No reviews yet. Be the first to write one.</Text>}
            />
            <View style={styles.footer}>
                <Button title="Write a review" onPress={() => router.push(getLogQuizRouteForQuiz(id))} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {flex: 1, backgroundColor: COLORS.background},
    list: {padding: SCREEN_PADDING, gap: 12},
    header: {gap: 4, marginBottom: 4},
    empty: {fontSize: 14, color: COLORS.mutedText},
    footer: {padding: SCREEN_PADDING, paddingTop: 8},
});
