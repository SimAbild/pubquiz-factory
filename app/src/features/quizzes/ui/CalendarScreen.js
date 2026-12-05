import {ScrollView, StyleSheet} from 'react-native';
import {router} from 'expo-router';
import {getQuizzesOnDaySortedByTime} from '@/features/quizzes/logic/quizRules';
import {getAllQuizzes} from '@/features/quizzes/logic/quizService';
import {summarizeRatingsByQuiz} from '@/features/quizzes/logic/ratingRules';
import useRatings from '@/features/quizzes/logic/useRatings';
import CalendarDayRow from '@/features/quizzes/ui/CalendarDayRow';
import {getDaysOfCurrentWeek, getTodayName} from '@/shared/logic/dateRules';
import {getQuizRoute} from '@/shared/logic/routeRules';
import {SCREEN_PADDING} from '@/shared/logic/themeConstants';
import ScreenTitle from '@/shared/ui/ScreenTitle';
import TabScreenSafeArea from '@/shared/ui/TabScreenSafeArea';
import {formatWeekRange} from '@/utils/format';

export default function CalendarScreen() {
    const quizzes = getAllQuizzes();
    const week = getDaysOfCurrentWeek();
    const todayName = getTodayName();
    const ratings = useRatings();
    const ratingSummaries = summarizeRatingsByQuiz(ratings);

    return (
        <TabScreenSafeArea>
            <ScrollView contentContainerStyle={styles.content}>
                <ScreenTitle title="Calendar" subtitle={formatWeekRange(week[0].date, week[week.length - 1].date)} />
                {week.map(({dayName, date}) => (
                    <CalendarDayRow
                        key={dayName}
                        dayName={dayName}
                        date={date}
                        quizzes={getQuizzesOnDaySortedByTime(quizzes, dayName)}
                        ratingSummaries={ratingSummaries}
                        isToday={dayName === todayName}
                        onPressQuiz={(quizId) => router.push(getQuizRoute(quizId))}
                    />
                ))}
            </ScrollView>
        </TabScreenSafeArea>
    );
}

const styles = StyleSheet.create({
    content: {padding: SCREEN_PADDING, gap: 18},
});
