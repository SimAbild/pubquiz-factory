import {ScrollView, StyleSheet} from 'react-native';
import {router} from 'expo-router';
import CalendarDay from '@/components/calendar/CalendarDay';
import useRatings from '@/hooks/useRatings';
import {getAllQuizzes} from '@/services/quizzes';
import ScreenTitle from '@/shared/components/ScreenTitle';
import TabScreenSafeArea from '@/shared/components/TabScreenSafeArea';
import {getCurrentWeek, getTodayName} from '@/shared/dateRules';
import {getQuizRoute} from '@/shared/routeRules';
import {SCREEN_PADDING} from '@/shared/themeConstants';
import {formatWeekRange} from '@/utils/format';
import {getQuizzesForDay} from '@/utils/quizzes';
import {summarizeRatingsByQuiz} from '@/utils/ratings';

export default function CalendarScreen() {
    const quizzes = getAllQuizzes();
    const week = getCurrentWeek();
    const todayName = getTodayName();
    const ratings = useRatings();
    const ratingSummaries = summarizeRatingsByQuiz(ratings);

    return (
        <TabScreenSafeArea>
            <ScrollView contentContainerStyle={styles.content}>
                <ScreenTitle title="Calendar" subtitle={formatWeekRange(week[0].date, week[week.length - 1].date)} />
                {week.map(({dayName, date}) => (
                    <CalendarDay
                        key={dayName}
                        dayName={dayName}
                        date={date}
                        quizzes={getQuizzesForDay(quizzes, dayName)}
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
