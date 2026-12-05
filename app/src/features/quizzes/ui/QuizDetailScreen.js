import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {router, useLocalSearchParams} from 'expo-router';
import {getQuizById, getQuizTitle} from '@/features/quizzes/logic/quizRules';
import {getAllQuizzes} from '@/features/quizzes/logic/quizService';
import {getRatingsForQuizNewestFirst, summarizeRatings} from '@/features/quizzes/logic/ratingRules';
import useRatings from '@/features/quizzes/logic/useRatings';
import QuizActionButtons from '@/features/quizzes/ui/QuizActionButtons';
import QuizInfoBoxes from '@/features/quizzes/ui/QuizInfoBoxes';
import RatingSummaryLine from '@/features/quizzes/ui/RatingSummaryLine';
import {getQuizReviewsRoute} from '@/shared/logic/routeRules';
import {COLORS, SCREEN_PADDING} from '@/shared/logic/themeConstants';
import ScreenTitle from '@/shared/ui/ScreenTitle';
import TagList from '@/shared/ui/TagList';
import {formatCount, formatQuizSubtitle} from '@/utils/format';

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
                    description={`average of ${formatCount(ratingSummary.count, 'rating', 'ratings')} from the logbook`}
                />
                <TagList tags={quiz.tags} />
                <QuizInfoBoxes quiz={quiz} />
            </ScrollView>
            <View style={styles.actions}>
                <QuizActionButtons quiz={quiz} onPressReviews={() => router.push(getQuizReviewsRoute(quiz.id))} />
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
