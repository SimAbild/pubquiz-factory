import {getRecentDatesOnDays} from '@/shared/logic/weekDates';

const MINUTES_PER_HOUR = 60;
const HOURS_PER_DAY = 24;
const LATE_NIGHT_CUTOFF_HOUR = 6;
const QUIZZES_SHOWN_PER_CALENDAR_DAY = 4;

export function getQuizzesOnDaySortedByTime(quizzes, dayName) {
    return sortQuizzesByStartTime(filterQuizzesByDay(quizzes, dayName));
}

export function countQuizzesForDay(quizzes, dayName) {
    return filterQuizzesByDay(quizzes, dayName).length;
}

export function hasQuizOnDay(quizzes, dayName) {
    return countQuizzesForDay(quizzes, dayName) > 0;
}

export function getQuizzesShownOnCalendarDay(quizzes, isExpanded) {
    return isExpanded ? quizzes : quizzes.slice(0, QUIZZES_SHOWN_PER_CALENDAR_DAY);
}

export function countHiddenCalendarQuizzes(quizzes) {
    return quizzes.length - QUIZZES_SHOWN_PER_CALENDAR_DAY;
}

export function getRecentQuizDates(quiz, count) {
    return quiz ? getRecentDatesOnDays(quiz.days, count) : [];
}

export function getMostRecentQuizDateOrToday(quiz) {
    return getRecentQuizDates(quiz, 1)[0] ?? new Date();
}

function filterQuizzesByDay(quizzes, dayName) {
    return quizzes.filter((quiz) => quiz.days.includes(dayName));
}

function sortQuizzesByStartTime(quizzes) {
    return [...quizzes].sort(
        (first, second) =>
            getSortableStartMinutes(first.startTime) - getSortableStartMinutes(second.startTime),
    );
}

function getSortableStartMinutes(startTime) {
    if (startTime === null) {
        return Number.MAX_SAFE_INTEGER;
    }
    const [hours, minutes] = startTime.split(':').map(Number);
    const eveningHours = hours < LATE_NIGHT_CUTOFF_HOUR ? hours + HOURS_PER_DAY : hours;
    return eveningHours * MINUTES_PER_HOUR + minutes;
}
