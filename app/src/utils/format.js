import {MAX_RATING} from '@/features/quizzes/logic/quizConstants';
import {UNNAMED_QUIZ_TITLE} from '@/features/quizzes/logic/quizRules';
import {getDayName, getShortDayName} from '@/shared/logic/dateRules';

const NO_VALUE = '—';
const LOCALE = 'en-GB';
const ORDINAL_SUFFIXES = {1: 'st', 2: 'nd', 3: 'rd'};
const TEENS_WITH_TH = [11, 12, 13];

export function formatPrice(priceDkk) {
    if (priceDkk === null) {
        return NO_VALUE;
    }
    if (priceDkk === 0) {
        return 'Free';
    }
    return `${priceDkk} kr`;
}

export function formatPriceWithNote(quiz) {
    const price = formatPrice(quiz.priceDkk);
    return quiz.priceNote ? `${price} ${quiz.priceNote}` : price;
}

export function formatStartTime(startTime) {
    return startTime ?? NO_VALUE;
}

export function formatTimeRange(startTime, endTime) {
    if (startTime === null) {
        return 'time unknown';
    }
    return endTime === null ? startTime : `${startTime}–${endTime}`;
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

export function formatQuizSubtitle(quiz) {
    const quizTitle = quiz.name === quiz.venue ? UNNAMED_QUIZ_TITLE : quiz.name;
    return `${quizTitle} · ${formatDayList(quiz.days)}, ${formatTimeRange(quiz.startTime, quiz.endTime)}`;
}

export function formatDaySubtitle(dayName, date, quizCount) {
    return `${dayName} ${formatDayAndMonth(date)} · ${formatCount(quizCount, 'quiz', 'quizzes')}`;
}

export function formatQuizNameAndDays(quiz) {
    return `${quiz.name} · ${quiz.days.join(', ')}`;
}

export function formatDate(date) {
    return date.toLocaleDateString(LOCALE, {day: 'numeric', month: 'short', year: 'numeric'});
}

export function formatWeekdayAndDate(date) {
    return `${getShortDayName(getDayName(date))} ${formatDayAndMonth(date)}`;
}

export function formatPluralDayList(days) {
    return formatDayList(days.map((dayName) => `${dayName}s`));
}

export function formatDayAndMonth(date) {
    return date.toLocaleDateString(LOCALE, {day: 'numeric', month: 'short'});
}

export function formatWeekRange(firstDate, lastDate) {
    if (firstDate.getMonth() === lastDate.getMonth()) {
        return `${firstDate.getDate()}–${formatDayAndFullMonth(lastDate)}`;
    }
    return `${formatDayAndFullMonth(firstDate)} – ${formatDayAndFullMonth(lastDate)}`;
}

export function formatPlacement(placement) {
    return placement === null ? NO_VALUE : formatOrdinal(placement);
}

export function formatRatingOutOfMax(rating) {
    return `${rating} / ${MAX_RATING} ★`;
}

export function formatAverageRating(average) {
    return average === null ? NO_VALUE : average.toFixed(1);
}

export function formatCount(count, singular, plural) {
    return `${count} ${count === 1 ? singular : plural}`;
}

function formatDayAndFullMonth(date) {
    return date.toLocaleDateString(LOCALE, {day: 'numeric', month: 'long'});
}

function formatOrdinal(number) {
    const suffix = TEENS_WITH_TH.includes(number % 100) ? 'th' : ORDINAL_SUFFIXES[number % 10] ?? 'th';
    return `${number}${suffix}`;
}
