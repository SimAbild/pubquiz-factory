import {TAG_NAMES} from '@/features/quizzes/logic/quizConstants';
import {formatDayAndMonth, formatDayList, getRecentDatesOnDays} from '@/shared/logic/dateRules';
import {getTagColors} from '@/shared/logic/tagColorRules';
import {NO_VALUE} from '@/shared/logic/themeConstants';

const MINUTES_PER_HOUR = 60;
const HOURS_PER_DAY = 24;

const LATE_NIGHT_CUTOFF_HOUR = 6;
const QUIZZES_SHOWN_PER_CALENDAR_DAY = 4;
const UNNAMED_QUIZ_TITLE = 'Quiz Night';

const SIGN_UP_DESCRIPTIONS = {
    'online': 'Sign up online',
    'door': 'Sign up at the door',
    'drop-in': 'Just show up, no sign-up needed',
    'email': 'Sign up by email',
    'sms': 'Sign up by text message',
    'instagram': 'Send a DM on Instagram to sign up',
    'facebook': 'Send a message on Facebook to sign up',
    'tickets': 'Buy a ticket in advance',
    'none': 'No sign-up needed',
    'unknown': 'Ask the venue how to sign up',
};

const SIGN_UP_TAG_NAMES = {
    'online': 'Online sign-up',
    'door': 'Sign up at door',
    'drop-in': 'Drop-in',
    'email': 'Email sign-up',
    'sms': 'SMS sign-up',
    'instagram': 'Instagram DM sign-up',
    'facebook': 'FB DM sign-up',
    'tickets': 'Tickets',
};

export function getQuizzesOnDaySortedByTime(quizzes, dayName) {
    return sortQuizzesByStartTime(filterQuizzesByDay(quizzes, dayName));
}

export function countQuizzesForDay(quizzes, dayName) {
    return filterQuizzesByDay(quizzes, dayName).length;
}

export function getQuizzesShownOnCalendarDay(quizzes, isExpanded) {
    return isExpanded ? quizzes : quizzes.slice(0, QUIZZES_SHOWN_PER_CALENDAR_DAY);
}

export function countHiddenCalendarQuizzes(quizzes) {
    return quizzes.length - QUIZZES_SHOWN_PER_CALENDAR_DAY;
}

export function getQuizById(quizzes, id) {
    return quizzes.find((quiz) => quiz.id === id);
}

export function sortQuizzesByName(quizzes) {
    return [...quizzes].sort((first, second) => first.name.localeCompare(second.name));
}

export function filterQuizzesByTag(quizzes, tagName) {
    return tagName === null ? quizzes : quizzes.filter((quiz) => quiz.tags.includes(tagName));
}

export function getQuizzesWithLocation(quizzes) {
    return quizzes.filter(hasLocation);
}

export function getQuizTitle(quiz) {
    return quiz.venue ?? quiz.name;
}

export function getStreetAddress(quiz) {
    return quiz.address ? quiz.address.split(',')[0] : null;
}

export function getDirectionsDestination(quiz) {
    if (hasLocation(quiz)) {
        return `${quiz.latitude},${quiz.longitude}`;
    }
    return quiz.address ?? `${getQuizTitle(quiz)}, København`;
}

export function getRecentQuizDates(quiz, count) {
    return quiz ? getRecentDatesOnDays(quiz.days, count) : [];
}

export function getMostRecentQuizDateOrToday(quiz) {
    return getRecentQuizDates(quiz, 1)[0] ?? new Date();
}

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

export function formatQuizSubtitle(quiz) {
    const quizTitle = quiz.name === quiz.venue ? UNNAMED_QUIZ_TITLE : quiz.name;
    return `${quizTitle} · ${formatDayList(quiz.days)}, ${formatTimeRange(quiz.startTime, quiz.endTime)}`;
}

export function formatDaySubtitle(dayName, date, quizCount) {
    return `${dayName} ${formatDayAndMonth(date)} · ${formatQuizCount(quizCount)}`;
}

export function formatQuizNameAndDays(quiz) {
    return `${quiz.name} · ${quiz.days.join(', ')}`;
}

export function formatCount(count, singular, plural) {
    return `${count} ${count === 1 ? singular : plural}`;
}

export function formatQuizCount(count) {
    return formatCount(count, 'quiz', 'quizzes');
}

export function formatSignUpDescription(quiz) {
    return SIGN_UP_DESCRIPTIONS[quiz.signUpType] ?? SIGN_UP_DESCRIPTIONS.unknown;
}

export function getQuizInfoBoxColors(quiz) {
    return {
        price: quiz.priceDkk === 0 ? getTagColors(TAG_NAMES.free) : undefined,
        deal: getTagColors(TAG_NAMES.deal),
        prize: getTagColors(TAG_NAMES.prize),
        signUp: getTagColors(SIGN_UP_TAG_NAMES[quiz.signUpType]),
    };
}

export function getTagDescription(tags, tagName) {
    return tags.find((tag) => tag.name === tagName)?.description ?? '';
}

export function getTagNamesInUse(tags, quizzes) {
    return tags
        .map((tag) => tag.name)
        .filter((tagName) => quizzes.some((quiz) => quiz.tags.includes(tagName)));
}

function formatTimeRange(startTime, endTime) {
    if (startTime === null) {
        return 'time unknown';
    }
    return endTime === null ? startTime : `${startTime}–${endTime}`;
}

function filterQuizzesByDay(quizzes, dayName) {
    return quizzes.filter((quiz) => quiz.days.includes(dayName));
}

function hasLocation(quiz) {
    return quiz.latitude !== null && quiz.longitude !== null;
}

function sortQuizzesByStartTime(quizzes) {
    return [...quizzes].sort((first, second) => getSortableStartMinutes(first.startTime) - getSortableStartMinutes(second.startTime));
}

function getSortableStartMinutes(startTime) {
    if (startTime === null) {
        return Number.MAX_SAFE_INTEGER;
    }
    const [hours, minutes] = startTime.split(':').map(Number);
    const eveningHours = hours < LATE_NIGHT_CUTOFF_HOUR ? hours + HOURS_PER_DAY : hours;
    return eveningHours * MINUTES_PER_HOUR + minutes;
}
