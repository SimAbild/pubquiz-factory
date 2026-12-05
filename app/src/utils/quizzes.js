import {LATE_NIGHT_CUTOFF_HOUR, SIGN_UP_DESCRIPTIONS, SIGN_UP_TAG_NAMES} from '@/constants/quizzes';
import {TAG_NAMES} from '@/constants/tags';
import {getRecentDatesOnDays} from '@/shared/logic/dateRules';
import {getTagColors} from '@/shared/logic/tagColorRules';

const MINUTES_PER_HOUR = 60;
const HOURS_PER_DAY = 24;

export function getQuizzesForDay(quizzes, day) {
    return sortQuizzesByStartTime(filterQuizzesByDay(quizzes, day));
}

export function countQuizzesForDay(quizzes, day) {
    return filterQuizzesByDay(quizzes, day).length;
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

export function getDestination(quiz) {
    if (hasLocation(quiz)) {
        return `${quiz.latitude},${quiz.longitude}`;
    }
    return quiz.address ?? `${getQuizTitle(quiz)}, København`;
}

export function getRecentQuizDates(quiz, count) {
    return quiz ? getRecentDatesOnDays(quiz.days, count) : [];
}

export function getLatestQuizDate(quiz) {
    return getRecentQuizDates(quiz, 1)[0] ?? new Date();
}

export function describeSignUp(quiz) {
    return SIGN_UP_DESCRIPTIONS[quiz.signUpType] ?? SIGN_UP_DESCRIPTIONS.unknown;
}

export function getPriceColors(quiz) {
    return quiz.priceDkk === 0 ? getTagColors(TAG_NAMES.free) : undefined;
}

export function getSignUpColors(quiz) {
    return getTagColors(SIGN_UP_TAG_NAMES[quiz.signUpType]);
}

function filterQuizzesByDay(quizzes, day) {
    return quizzes.filter((quiz) => quiz.days.includes(day));
}

function hasLocation(quiz) {
    return quiz.latitude !== null && quiz.longitude !== null;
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
