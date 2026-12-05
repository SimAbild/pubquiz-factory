import {formatDayAndMonth, formatDayList} from '@/shared/logic/dateFormatting';
import {NO_VALUE} from '@/shared/logic/themeConstants';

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

function formatTimeRange(startTime, endTime) {
    if (startTime === null) {
        return 'time unknown';
    }
    return endTime === null ? startTime : `${startTime}–${endTime}`;
}
