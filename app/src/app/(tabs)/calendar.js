import {ScrollView, StyleSheet} from 'react-native';
import {router} from 'expo-router';
import {SCREEN_PADDING} from '../../constants/layout';
import useRatings from '../../hooks/useRatings';
import {getAllQuizzes} from '../../services/quizzes';
import {getCurrentWeek, getTodayName} from '../../utils/days';
import {formatWeekRange} from '../../utils/format';
import {getQuizzesForDay} from '../../utils/quizzes';
import {summarizeRatingsByQuiz} from '../../utils/ratings';
import {getQuizRoute} from '../../utils/routes';
import ScreenTitle from '../../components/shared/ScreenTitle';
import TabScreen from '../../components/shared/TabScreen';
import CalendarDay from '../../components/calendar/CalendarDay';

export default function CalendarScreen() {
    const quizzes = getAllQuizzes();
    const week = getCurrentWeek();
    const todayName = getTodayName();
    const ratings = useRatings();
    const ratingSummaries = summarizeRatingsByQuiz(ratings);

    return (
        <TabScreen>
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
        </TabScreen>
    );
}

const styles = StyleSheet.create({
    content: {padding: SCREEN_PADDING, gap: 18},
});
