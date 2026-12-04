import {LATE_NIGHT_CUTOFF_HOUR, SIGN_UP_DESCRIPTIONS} from '../constants/quizzes';

const MINUTES_PER_HOUR = 60;
const HOURS_PER_DAY = 24;

export function getQuizzesForDay(quizzes, day) {
    return sortQuizzesByStartTime(quizzes.filter((quiz) => quiz.days.includes(day)));
}

export function countQuizzesForDay(quizzes, day) {
    return getQuizzesForDay(quizzes, day).length;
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
    return quizzes.filter((quiz) => quiz.latitude !== null && quiz.longitude !== null);
}

export function getQuizTitle(quiz) {
    return quiz.venue ?? quiz.name;
}

export function getStreetAddress(quiz) {
    return quiz.address ? quiz.address.split(',')[0] : null;
}

export function getDestination(quiz) {
    if (quiz.latitude !== null && quiz.longitude !== null) {
        return `${quiz.latitude},${quiz.longitude}`;
    }
    return quiz.address ?? `${getQuizTitle(quiz)}, København`;
}

export function describeSignUp(quiz) {
    return SIGN_UP_DESCRIPTIONS[quiz.signUpType] ?? SIGN_UP_DESCRIPTIONS.unknown;
}

export function hasOnlineSignUp(quiz) {
    return quiz.signUpType === 'online' && quiz.signUpUrl !== null;
}

function sortQuizzesByStartTime(quizzes) {
    return [...quizzes].sort((first, second) => getEveningMinutes(first.startTime) - getEveningMinutes(second.startTime));
}

function getEveningMinutes(startTime) {
    if (startTime === null) {
        return Number.MAX_SAFE_INTEGER;
    }
    const [hours, minutes] = startTime.split(':').map(Number);
    const eveningHours = hours < LATE_NIGHT_CUTOFF_HOUR ? hours + HOURS_PER_DAY : hours;
    return eveningHours * MINUTES_PER_HOUR + minutes;
}
