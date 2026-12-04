




export function getQuizzesForDay(quizzes, day) {
    return quizzes.filter((quiz) => quiz.days.includes(day));
}

export function countQuizzesForDay(quizzes, day) {
    return getQuizzesForDay(quizzes, day).length;
}

export function getQuizById(quizzes, id) {
    return quizzes.find((quiz) => quiz.id === id)
}

export function sortQuizzesByName(quizzes) {
    return [...quizzes].sort((first, second) => first.name.localeCompare(second.name))
}


