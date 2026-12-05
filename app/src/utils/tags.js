export function getTagDescription(tags, tagName) {
    return tags.find((tag) => tag.name === tagName)?.description ?? '';
}

export function getTagNamesInUse(tags, quizzes) {
    return tags
        .map((tag) => tag.name)
        .filter((tagName) => quizzes.some((quiz) => quiz.tags.includes(tagName)));
}
