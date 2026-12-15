const JAVASCRIPT_MONDAY_OFFSET = 6;
const DAYS_IN_WEEK = 7;

export const WEEK_DAY_NAMES = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
];

export function getTodayName() {
    return getDayName(new Date());
}

export function getDayName(date) {
    return WEEK_DAY_NAMES[getMondayBasedDayIndex(date)];
}

export function getDaysOfCurrentWeek() {
    const today = new Date();
    const monday = addDays(today, -getMondayBasedDayIndex(today));
    return WEEK_DAY_NAMES.map((dayName, index) => ({dayName, date: addDays(monday, index)}));
}

export function getDateOfDay(week, dayName) {
    return week.find((weekDay) => weekDay.dayName === dayName).date;
}

export function getNeighbourDayName(dayName, step) {
    const dayIndex = WEEK_DAY_NAMES.indexOf(dayName);
    return WEEK_DAY_NAMES[(dayIndex + step + DAYS_IN_WEEK) % DAYS_IN_WEEK];
}

export function getRecentDatesOnDays(dayNames, count) {
    const recentDates = [];
    const today = new Date();
    for (let daysBack = 0; daysBack < count * DAYS_IN_WEEK && recentDates.length < count; daysBack++) {
        const date = addDays(today, -daysBack);
        if (dayNames.includes(getDayName(date))) {
            recentDates.push(date);
        }
    }
    return recentDates;
}

export function isSameDay(firstDate, secondDate) {
    return firstDate.toDateString() === secondDate.toDateString();
}

export function isBeforeToday(date) {
    const today = new Date();
    return date < new Date(today.getFullYear(), today.getMonth(), today.getDate());
}

export function getMondayBasedDayIndex(date) {
    return (date.getDay() + JAVASCRIPT_MONDAY_OFFSET) % DAYS_IN_WEEK;
}

export function addDays(date, numberOfDays) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + numberOfDays);
}
