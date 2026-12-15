import {addDays, getMondayBasedDayIndex} from '@/shared/logic/weekDates';

const DAYS_IN_WEEK = 7;

export function getFirstDayOfMonth(date) {
    return new Date(date.getFullYear(), date.getMonth(), 1);
}

export function addMonths(monthStart, step) {
    return new Date(monthStart.getFullYear(), monthStart.getMonth() + step, 1);
}

export function getMonthWeeks(monthStart) {
    const firstShownDay = addDays(monthStart, -getMondayBasedDayIndex(monthStart));
    const nextMonthStart = addMonths(monthStart, 1);
    const weeks = [];
    let weekStart = firstShownDay;
    while (weekStart < nextMonthStart) {
        weeks.push(getWeekDays(weekStart, monthStart));
        weekStart = addDays(weekStart, DAYS_IN_WEEK);
    }
    return weeks;
}

export function isBeforeToday(date) {
    const today = new Date();
    return date < new Date(today.getFullYear(), today.getMonth(), today.getDate());
}

function getWeekDays(weekStart, monthStart) {
    return Array.from({length: DAYS_IN_WEEK}, (_, index) => {
        const date = addDays(weekStart, index);
        return {date, isInMonth: date.getMonth() === monthStart.getMonth()};
    });
}
