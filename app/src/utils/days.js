import {WEEK_DAYS} from '../constants/days';

const JAVASCRIPT_MONDAY_OFFSET = 6;
const DAYS_IN_WEEK = 7;

export function getTodayName() {
    return WEEK_DAYS[getMondayBasedDayIndex(new Date())];
}

export function getShortDayName(day) {
    return day.slice(0, 3);
}

export function getCurrentWeek() {
    const today = new Date();
    const monday = addDays(today, -getMondayBasedDayIndex(today));
    return WEEK_DAYS.map((dayName, index) => ({dayName, date: addDays(monday, index)}));
}

function getMondayBasedDayIndex(date) {
    return (date.getDay() + JAVASCRIPT_MONDAY_OFFSET) % DAYS_IN_WEEK;
}

function addDays(date, numberOfDays) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + numberOfDays);
}

export function getDateOfDay(week, dayName) {
    return week.find((weekDay) => weekDay.dayName === dayName).date;
}

export function getNeighbourDay(day, step) {
    const dayIndex = WEEK_DAYS.indexOf(day);
    return WEEK_DAYS[(dayIndex + step + DAYS_IN_WEEK) % DAYS_IN_WEEK];
}
