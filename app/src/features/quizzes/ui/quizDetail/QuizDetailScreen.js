import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {router, useLocalSearchParams} from 'expo-router';
import {getAllQuizzes, getQuizById, getQuizTitle} from '@/features/quizzes/logic/quizCatalog';
import {formatQuizSubtitle} from '@/features/quizzes/logic/quizFormatting';
import {getRatingsForQuizNewestFirst} from '@/features/quizzes/logic/ratingCatalog';
import {formatRatingCount} from '@/features/quizzes/logic/ratingFormatting';
import {summarizeRatings} from '@/features/quizzes/logic/ratingStatistics';
import useRatings from '@/features/quizzes/hooks/useRatings';
import QuizActionButtons from '@/features/quizzes/ui/quizDetail/QuizActionButtons';
import QuizInfoBoxes from '@/features/quizzes/ui/quizDetail/QuizInfoBoxes';
import RatingSummaryLine from '@/features/quizzes/ui/RatingSummaryLine';
import {getQuizReviewsRoute} from '@/shared/logic/routes';
import {COLORS, SCREEN_PADDING} from '@/shared/logic/themeConstants';
import ScreenTitle from '@/shared/ui/ScreenTitle';
import TagList from '@/shared/ui/TagList';

export default function QuizDetailScreen() {
    const {id} = useLocalSearchParams();
    const quiz = getQuizById(getAllQuizzes(), id);
    const ratings = useRatings();

    if (!quiz) {
        return <Text style={styles.notFound}>Quiz not found</Text>;
    }

    const ratingSummary = summarizeRatings(getRatingsForQuizNewestFirst(ratings, quiz.id));

    return (
        <View style={styles.screen}>
            <ScrollView contentContainerStyle={styles.content}>
                <ScreenTitle title={getQuizTitle(quiz)} subtitle={formatQuizSubtitle(quiz)} />
                <RatingSummaryLine
                    summary={ratingSummary}
                    description={`average of ${formatRatingCount(ratingSummary.count)} from the logbook`}
                />
                <TagList tags={quiz.tags} />
                <QuizInfoBoxes quiz={quiz} />
            </ScrollView>
            <View style={styles.actions}>
                <QuizActionButtons
                    quiz={quiz}
                    onPressReviews={() => router.push(getQuizReviewsRoute(quiz.id))}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    screen: {flex: 1, backgroundColor: COLORS.background},
    content: {padding: SCREEN_PADDING, gap: 14},
    actions: {padding: SCREEN_PADDING, paddingTop: 8},
    notFound: {padding: SCREEN_PADDING, color: COLORS.mutedText},
});
