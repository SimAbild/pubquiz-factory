

export function formatPrice(priceDkk){
    if (priceDkk === null){
        return "Price unknown"
    }
    if (priceDkk === 0){
        return "Free"
    }
    return priceDkk + " kr"
}

export function formatTime(startTime){
    if (startTime === null){
        return "Start time unknown"
    }
    return startTime
}

export function formatQuizLabel(quiz){
    return quiz.name + " · " + quiz.days.join(", ")
}

export function formatDate(date){
    return date.toLocaleDateString("en-GB", {day: "numeric", month: "short", year: "numeric"})
}