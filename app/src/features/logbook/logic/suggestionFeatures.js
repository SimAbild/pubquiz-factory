import {getQuizById} from '@/features/quizzes/logic/quizCatalog';
import {calculateAverage} from '@/features/quizzes/logic/ratingStatistics';

const NO_SIMILAR_RATING = 0;
const WANTED_TAG_NOT_KNOWN = 0;
const NO_TAGS_MATCH = 0;

export function buildQuizFeatures({quiz, logs, quizzes, ratingSummaries}) {
    const ratedQuizzes = logs
        .filter((log) => log.rating !== null)
        .map((log) => ({rating: log.rating, tags: getQuizById(quizzes, log.quizId)?.tags ?? []}));
    const seenTags = new Set(ratedQuizzes.flatMap((ratedQuiz) => ratedQuiz.tags));
    const similarRatings = ratedQuizzes
        .filter((ratedQuiz) => ratedQuiz.tags.some((tag) => quiz.tags.includes(tag)))
        .map((ratedQuiz) => ratedQuiz.rating);
    return {
        price_dkk: quiz.priceDkk,
        tag_match: calculateTagMatch(quiz.tags, seenTags),
        tag_rating: calculateAverage(similarRatings) ?? NO_SIMILAR_RATING,
        has_wanted_tag: WANTED_TAG_NOT_KNOWN,
        quiz_avg_rating: ratingSummaries[quiz.id]?.average ?? null,
        day: quiz.days[0],
    };
}

function calculateTagMatch(quizTags, seenTags) {
    if (quizTags.length === 0) {
        return NO_TAGS_MATCH;
    }
    return quizTags.filter((tag) => seenTags.has(tag)).length / quizTags.length;
}
