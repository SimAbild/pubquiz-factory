import {collection, doc, onSnapshot, orderBy, query, writeBatch} from 'firebase/firestore';
import {deleteLogPhotos} from '@/features/logbook/logic/photoService';
import {db, LOGS_COLLECTION, RATINGS_COLLECTION, USERS_COLLECTION} from '@/shared/logic/firebaseService';

export function generateNewLogId(userId) {
    return doc(getLogsRef(userId)).id;
}

export async function saveLogAndRating(userId, logId, log) {
    const batch = writeBatch(db);
    batch.set(getLogRef(userId, logId), log);
    if (log.quizId !== null) {
        batch.set(getRatingRef(logId), buildRatingFromLog(userId, log));
    }
    await batch.commit();
}

export async function deleteLogWithRatingAndPhotos(userId, log) {
    await deleteLogPhotos(userId, log.id);
    const batch = writeBatch(db);
    batch.delete(getLogRef(userId, log.id));
    if (log.quizId !== null) {
        batch.delete(getRatingRef(log.id));
    }
    await batch.commit();
}

export function listenToLogs(userId, onChange) {
    const newestFirst = query(getLogsRef(userId), orderBy('date', 'desc'));
    return onSnapshot(newestFirst, (snapshot) => onChange(snapshot.docs.map(convertDocumentToLog)));
}

function getLogsRef(userId) {
    return collection(db, USERS_COLLECTION, userId, LOGS_COLLECTION);
}

function getLogRef(userId, logId) {
    return doc(getLogsRef(userId), logId);
}

function getRatingRef(logId) {
    return doc(db, RATINGS_COLLECTION, logId);
}

function buildRatingFromLog(userId, log) {
    return {
        quizId: log.quizId,
        userId: userId,
        teamName: log.teamName,
        date: log.date,
        rating: log.rating,
        review: log.review,
    };
}

function convertDocumentToLog(logDocument) {
    const log = logDocument.data();
    return {...log, id: logDocument.id, date: log.date.toDate()};
}
