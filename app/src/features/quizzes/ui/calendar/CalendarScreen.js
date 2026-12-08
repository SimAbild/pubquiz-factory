import {ScrollView, StyleSheet} from 'react-native';
import {router} from 'expo-router';
import {getAllQuizzes} from '@/features/quizzes/logic/quizCatalog';
import {getQuizzesOnDaySortedByTime} from '@/features/quizzes/logic/quizSchedule';
import {summarizeRatingsByQuiz} from '@/features/quizzes/logic/ratingStatistics';
import useRatings from '@/features/quizzes/hooks/useRatings';
import CalendarDayRow from '@/features/quizzes/ui/calendar/CalendarDayRow';
import {formatWeekRange} from '@/shared/logic/dateFormatting';
import {getDaysOfCurrentWeek, getTodayName} from '@/shared/logic/weekDates';
import {getQuizRoute} from '@/shared/logic/routes';
import {SCREEN_PADDING} from '@/shared/logic/themeConstants';
import ScreenTitle from '@/shared/ui/ScreenTitle';
import TabScreenSafeArea from '@/shared/ui/TabScreenSafeArea';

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
