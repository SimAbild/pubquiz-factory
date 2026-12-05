import {COLORS} from '@/shared/theme';

export const STACK_SCREEN_OPTIONS = {
    title: '',
    headerTransparent: false,
    headerShadowVisible: false,
    headerBackButtonDisplayMode: 'minimal',
    headerTintColor: COLORS.primary,
    headerStyle: {backgroundColor: COLORS.background},
    contentStyle: {backgroundColor: COLORS.background},
};

export const TAB_ICONS = {
    index: 'list',
    calendar: 'calendar-outline',
    map: 'location-outline',
    logbook: 'book-outline',
};

export const LOG_QUIZ_ROUTE = '/log-quiz';

export function getQuizRoute(quizId) {
    return `/quiz/${quizId}`;
}

export function getQuizReviewsRoute(quizId) {
    return `/quiz/${quizId}/reviews`;
}

export function getLogQuizRouteForQuiz(quizId) {
    return `${LOG_QUIZ_ROUTE}?quizId=${quizId}`;
}

export function getLogbookEntryRoute(entryId) {
    return `/logbook/${entryId}`;
}
