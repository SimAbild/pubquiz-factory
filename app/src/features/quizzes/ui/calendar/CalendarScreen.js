import {useState} from 'react';
import {ScrollView, StyleSheet} from 'react-native';
import {router} from 'expo-router';
import {getAllQuizzes} from '@/features/quizzes/logic/quizCatalog';
import {getQuizzesOnDaySortedByTime, hasQuizOnDay} from '@/features/quizzes/logic/quizSchedule';
import {summarizeRatingsByQuiz} from '@/features/quizzes/logic/ratingStatistics';
import useRatings from '@/features/quizzes/hooks/useRatings';
import CalendarDayRow from '@/features/quizzes/ui/calendar/CalendarDayRow';
import MonthGrid from '@/features/quizzes/ui/calendar/MonthGrid';
import MonthHeader from '@/features/quizzes/ui/calendar/MonthHeader';
import {
    addMonths,
    getDefaultSelectedDate,
    getFirstDayOfMonth,
    getMonthWeeks,
} from '@/shared/logic/monthDates';
import {getDayName, isSameDay} from '@/shared/logic/weekDates';
import {getQuizRoute} from '@/shared/logic/routes';
import {SCREEN_PADDING} from '@/shared/logic/themeConstants';
import ScreenTitle from '@/shared/ui/ScreenTitle';
import TabScreenSafeArea from '@/shared/ui/TabScreenSafeArea';

const PREVIOUS_MONTH_STEP = -1;
const NEXT_MONTH_STEP = 1;

export default function CalendarScreen() {
    const quizzes = getAllQuizzes();
    const ratings = useRatings();
    const ratingSummaries = summarizeRatingsByQuiz(ratings);
    const today = new Date();
    const currentMonth = getFirstDayOfMonth(today);
    const [visibleMonth, setVisibleMonth] = useState(currentMonth);
    const [selectedDate, setSelectedDate] = useState(today);

    function handleChangeMonth(step) {
        const newMonth = addMonths(visibleMonth, step);
        setVisibleMonth(newMonth);
        setSelectedDate(getDefaultSelectedDate(newMonth, today));
    }

    function hasQuizOnDate(date) {
        return hasQuizOnDay(quizzes, getDayName(date));
    }

    const selectedDayName = getDayName(selectedDate);
    const dayRowKeyThatResetsExpandedState = selectedDate.toDateString();
    return (
        <TabScreenSafeArea>
            <ScrollView contentContainerStyle={styles.content}>
                <ScreenTitle title="Calendar" subtitle="Plan your quiz nights" />
                <MonthHeader
                    visibleMonth={visibleMonth}
                    isPreviousDisabled={isSameDay(visibleMonth, currentMonth)}
                    onPrevious={() => handleChangeMonth(PREVIOUS_MONTH_STEP)}
                    onNext={() => handleChangeMonth(NEXT_MONTH_STEP)}
                />
                <MonthGrid
                    weeks={getMonthWeeks(visibleMonth)}
                    selectedDate={selectedDate}
                    hasQuizOnDate={hasQuizOnDate}
                    onSelectDate={setSelectedDate}
                />
                <CalendarDayRow
                    key={dayRowKeyThatResetsExpandedState}
                    dayName={selectedDayName}
                    date={selectedDate}
                    quizzes={getQuizzesOnDaySortedByTime(quizzes, selectedDayName)}
                    ratingSummaries={ratingSummaries}
                    isToday={isSameDay(selectedDate, today)}
                    onPressQuiz={(quizId) => router.push(getQuizRoute(quizId))}
                />
            </ScrollView>
        </TabScreenSafeArea>
    );
}

const styles = StyleSheet.create({
    content: {padding: SCREEN_PADDING, gap: 18},
});
