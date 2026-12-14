import {getAllQuizzes, getQuizTitle} from '@/features/quizzes/logic/quizCatalog';
import {formatQuizSubtitle, formatSignUpDescription} from '@/features/quizzes/logic/quizFormatting';
import {getAllTags} from '@/features/quizzes/logic/quizTags';

const quizzes = getAllQuizzes();
const knownTagNames = getAllTags().map((tag) => tag.name);

test('every quiz has its own id', () => {
    const ids = quizzes.map((quiz) => quiz.id);

    expect(new Set(ids).size).toBe(ids.length);
});

test.each(quizzes)('$id has a title', (quiz) => {
    expect(getQuizTitle(quiz)).toBeTruthy();
});

test.each(quizzes)('$id has no missing values in its subtitle', (quiz) => {
    expect(formatQuizSubtitle(quiz)).not.toContain('undefined');
});

test.each(quizzes)('$id describes how to sign up', (quiz) => {
    expect(formatSignUpDescription(quiz)).toBeTruthy();
});

test.each(quizzes)('$id has only known tags', (quiz) => {
    expect(knownTagNames).toEqual(expect.arrayContaining(quiz.tags));
});
