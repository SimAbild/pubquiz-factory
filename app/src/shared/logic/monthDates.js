import {addDays, getMondayBasedDayIndex, isSameDay} from '@/shared/logic/weekDates';

const DAYS_IN_WEEK = 7;

export function getFirstDayOfMonth(date) {
    return new Date(date.getFullYear(), date.getMonth(), 1);
}

export function addMonths(monthStart, step) {
    return new Date(monthStart.getFullYear(), monthStart.getMonth() + step, 1);
}

export function getDefaultSelectedDate(month, today) {
    return isSameDay(month, getFirstDayOfMonth(today)) ? today : month;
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

function getWeekDays(weekStart, monthStart) {
    return Array.from({length: DAYS_IN_WEEK}, (_, index) => {
        const date = addDays(weekStart, index);
        return {date, isInMonth: date.getMonth() === monthStart.getMonth()};
    });
}
