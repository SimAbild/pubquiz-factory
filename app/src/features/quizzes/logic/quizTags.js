import tagsJson from '../../../../data/tags.json';
import {getTagColors} from '@/shared/logic/tagColorRules';

const TAG_NAMES = {free: 'Free', deal: 'Deal', prize: 'Prize'};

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

export function getAllTags() {
    return tagsJson;
}

export function getTagDescription(tags, tagName) {
    return tags.find((tag) => tag.name === tagName)?.description ?? '';
}

export function getTagNamesInUse(tags, quizzes) {
    return tags
        .map((tag) => tag.name)
        .filter((tagName) => quizzes.some((quiz) => quiz.tags.includes(tagName)));
}

export function getQuizInfoBoxColors(quiz) {
    return {
        price: quiz.priceDkk === 0 ? getTagColors(TAG_NAMES.free) : undefined,
        deal: getTagColors(TAG_NAMES.deal),
        prize: getTagColors(TAG_NAMES.prize),
        signUp: getTagColors(SIGN_UP_TAG_NAMES[quiz.signUpType]),
    };
}
