import {FlatList, StyleSheet, Text, View} from 'react-native';
import {router, useLocalSearchParams} from 'expo-router';
import {DELETE_REVIEW_CONFIRMATION} from '@/constants/logbook';
import useSignedInUser from '@/features/account/logic/useSignedInUser';
import {
    getRatingsForQuiz,
    getReviews,
    isWrittenBy,
    summarizeRatings,
} from '@/features/quizzes/logic/ratingRules';
import useRatings from '@/features/quizzes/logic/useRatings';
import RatingSummaryLine from '@/features/quizzes/ui/RatingSummaryLine';
import ReviewCard from '@/features/quizzes/ui/ReviewCard';
import {deleteLogEntry} from '@/services/logbook';
import {getLogQuizRouteForQuiz} from '@/shared/logic/routeRules';
import {COLORS, SCREEN_PADDING} from '@/shared/logic/themeConstants';
import Button from '@/shared/ui/Button';
import ScreenTitle from '@/shared/ui/ScreenTitle';
import SwipeToDeleteRow from '@/shared/ui/SwipeToDeleteRow';
import {formatCount} from '@/utils/format';

export default function QuizReviewsScreen() {
    const {id} = useLocalSearchParams();
    const ratings = useRatings();
    const user = useSignedInUser();
    const quizRatings = getRatingsForQuiz(ratings, id);
    const reviews = getReviews(quizRatings);
    const ratingSummary = summarizeRatings(quizRatings);

    function handleDeleteReview(review) {
        return deleteLogEntry(user.uid, review);
    }

    function renderReview({item}) {
        const reviewCard = <ReviewCard review={item} />;
        if (!isWrittenBy(item, user?.uid)) {
            return reviewCard;
        }
        return (
            <SwipeToDeleteRow confirmation={DELETE_REVIEW_CONFIRMATION} onDelete={() => handleDeleteReview(item)}>
                {reviewCard}
            </SwipeToDeleteRow>
        );
    }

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
                renderItem={renderReview}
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
