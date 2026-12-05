const LOCALE = 'en-GB';
const JAVASCRIPT_MONDAY_OFFSET = 6;
const DAYS_IN_WEEK = 7;

const WEEK_DAY_NAMES = [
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

function getDayName(date) {
    return WEEK_DAY_NAMES[getMondayBasedDayIndex(date)];
}

export function getShortDayName(dayName) {
    return dayName.slice(0, 3);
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

export function formatDayList(days) {
    if (days.length <= 1) {
        return days.join('');
    }
    return `${days.slice(0, -1).join(', ')} and ${days[days.length - 1]}`;
}

export function formatShortDayList(days) {
    return days.map(getShortDayName).join(' & ');
}

export function formatPluralDayList(days) {
    return formatDayList(days.map((dayName) => `${dayName}s`));
}

export function formatDate(date) {
    return date.toLocaleDateString(LOCALE, {day: 'numeric', month: 'short', year: 'numeric'});
}

export function formatDayAndMonth(date) {
    return date.toLocaleDateString(LOCALE, {day: 'numeric', month: 'short'});
}

export function formatWeekdayAndDate(date) {
    return `${getShortDayName(getDayName(date))} ${formatDayAndMonth(date)}`;
}

export function formatWeekRange(firstDate, lastDate) {
    if (firstDate.getMonth() === lastDate.getMonth()) {
        return `${firstDate.getDate()}–${formatDayAndFullMonth(lastDate)}`;
    }
    return `${formatDayAndFullMonth(firstDate)} – ${formatDayAndFullMonth(lastDate)}`;
}

function formatDayAndFullMonth(date) {
    return date.toLocaleDateString(LOCALE, {day: 'numeric', month: 'long'});
}

function getMondayBasedDayIndex(date) {
    return (date.getDay() + JAVASCRIPT_MONDAY_OFFSET) % DAYS_IN_WEEK;
}

function addDays(date, numberOfDays) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + numberOfDays);
}
