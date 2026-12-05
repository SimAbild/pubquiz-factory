import quizzesJson from '../../../../data/quizzes.json';
import tagsJson from '../../../../data/tags.json';

export function getAllQuizzes() {
    return quizzesJson;
}

export function getAllTags() {
    return tagsJson;
}
