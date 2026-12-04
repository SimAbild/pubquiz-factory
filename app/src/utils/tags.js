import {TAG_COLORS, TAG_COLORS_BY_NAME} from '../constants/tags';

export function getTagColors(tagName) {
    return TAG_COLORS_BY_NAME[tagName] ?? TAG_COLORS.neutral;
}

export function getTagDescription(tags, tagName) {
    return tags.find((tag) => tag.name === tagName)?.description ?? '';
}

export function getTagNamesInUse(tags, quizzes) {
    return tags
        .map((tag) => tag.name)
        .filter((tagName) => quizzes.some((quiz) => quiz.tags.includes(tagName)));
}
