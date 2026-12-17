import {FlatList, StyleSheet, Text, View} from 'react-native';
import {router, useLocalSearchParams} from 'expo-router';
import useSignedInUser from '@/features/account/hooks/useSignedInUser';
import {deleteLogWithRatingAndPhotos} from '@/features/logbook/api/logService';
import {
    getRatingsForQuizNewestFirst,
    getRatingsWithReview,
    isWrittenBy,
} from '@/features/quizzes/logic/ratingCatalog';
import {formatRatingCount} from '@/features/quizzes/logic/ratingFormatting';
import {summarizeRatings} from '@/features/quizzes/logic/ratingStatistics';
import useRatings from '@/features/quizzes/hooks/useRatings';
import RatingSummaryLine from '@/features/quizzes/ui/RatingSummaryLine';
import ReviewCard from '@/features/quizzes/ui/quizReviews/ReviewCard';
import {getLogQuizRouteForQuiz} from '@/shared/logic/routes';
import {COLORS, SCREEN_PADDING} from '@/shared/logic/themeConstants';
import Button from '@/shared/ui/Button';
import ScreenTitle from '@/shared/ui/ScreenTitle';
import SwipeToDeleteRow from '@/shared/ui/SwipeToDeleteRow';

const DELETE_REVIEW_CONFIRMATION = {
    title: 'Delete your review?',
    message:
        'Your review belongs to a log in your logbook. The whole log, its rating and photos are deleted. This cannot be undone.',
};

export default function QuizReviewsScreen() {
    const {id} = useLocalSearchParams();
    const ratings = useRatings();
    const user = useSignedInUser();
    const quizRatings = getRatingsForQuizNewestFirst(ratings, id);
    const ratingsWithReview = getRatingsWithReview(quizRatings);
    const ratingSummary = summarizeRatings(quizRatings);

    function handleDeleteReviewAndItsLog(rating) {
        return deleteLogWithRatingAndPhotos(user.uid, rating);
    }

    function renderReview({item}) {
        const reviewCard = <ReviewCard rating={item} />;
        if (!isWrittenBy(item, user?.uid)) {
            return reviewCard;
        }
        return (
            <SwipeToDeleteRow
                confirmationTexts={DELETE_REVIEW_CONFIRMATION}
                onDelete={() => handleDeleteReviewAndItsLog(item)}
            >
                {reviewCard}
            </SwipeToDeleteRow>
        );
    }

    return (
        <View style={styles.screen}>
            <FlatList
                data={ratingsWithReview}
                keyExtractor={(rating) => rating.id}
                contentContainerStyle={styles.list}
                ListHeaderComponent={
                    <View style={styles.header}>
                        <ScreenTitle title="Reviews" />
                        <RatingSummaryLine
                            summary={ratingSummary}
                            description={`${formatRatingCount(ratingSummary.count)}, ${ratingsWithReview.length} with a review`}
                        />
                    </View>
                }
                renderItem={renderReview}
                ListEmptyComponent={
                    <Text style={styles.empty}>No reviews yet. Be the first to write one.</Text>
                }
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
