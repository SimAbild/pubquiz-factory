import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {router, useLocalSearchParams} from 'expo-router';
import QuizActionButtons from '@/components/quizDetail/QuizActionButtons';
import QuizInfoBoxes from '@/components/quizDetail/QuizInfoBoxes';
import RatingSummaryLine from '@/components/shared/RatingSummaryLine';
import useRatings from '@/hooks/useRatings';
import {getAllQuizzes} from '@/services/quizzes';
import ScreenTitle from '@/shared/components/ScreenTitle';
import TagList from '@/shared/components/TagList';
import {getQuizReviewsRoute} from '@/shared/routeRules';
import {COLORS, SCREEN_PADDING} from '@/shared/themeConstants';
import {formatCount, formatQuizSubtitle} from '@/utils/format';
import {getQuizById, getQuizTitle} from '@/utils/quizzes';
import {getRatingsForQuiz, summarizeRatings} from '@/utils/ratings';

export default function QuizDetailScreen() {
    const {id} = useLocalSearchParams();
    const quiz = getQuizById(getAllQuizzes(), id);
    const ratings = useRatings();

    if (!quiz) {
        return <Text style={styles.notFound}>Quiz not found</Text>;
    }

    const ratingSummary = summarizeRatings(getRatingsForQuiz(ratings, quiz.id));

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
