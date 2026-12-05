import {getDayName} from '@/shared/logic/weekDates';

const LOCALE = 'en-GB';

export function formatShortDayName(dayName) {
    return dayName.slice(0, 3);
}

export function formatDayList(days) {
    if (days.length <= 1) {
        return days.join('');
    }
    return `${days.slice(0, -1).join(', ')} and ${days[days.length - 1]}`;
}

export function formatShortDayList(days) {
    return days.map(formatShortDayName).join(' & ');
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
    return `${formatShortDayName(getDayName(date))} ${formatDayAndMonth(date)}`;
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
