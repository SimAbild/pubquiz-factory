import {collection, doc, onSnapshot, orderBy, query, writeBatch} from 'firebase/firestore';
import {deleteEntryPhotos} from '@/features/logbook/logic/photoService';
import {db, LOGS_COLLECTION, RATINGS_COLLECTION, USERS_COLLECTION} from '@/shared/logic/firebaseService';

export function createLogEntryId(userId) {
    return doc(getEntriesRef(userId)).id;
}

export async function saveLogEntry(userId, entryId, entry) {
    const batch = writeBatch(db);
    batch.set(getEntryRef(userId, entryId), entry);
    if (entry.quizId !== null) {
        batch.set(getRatingRef(entryId), createRating(userId, entry));
    }
    await batch.commit();
}

export async function deleteLogEntry(userId, entry) {
    await deleteEntryPhotos(userId, entry.id);
    const batch = writeBatch(db);
    batch.delete(getEntryRef(userId, entry.id));
    if (entry.quizId !== null) {
        batch.delete(getRatingRef(entry.id));
    }
    await batch.commit();
}

export function listenToLogEntries(userId, onChange) {
    const newestFirst = query(getEntriesRef(userId), orderBy('date', 'desc'));
    return onSnapshot(newestFirst, (snapshot) => onChange(snapshot.docs.map(toLogEntry)));
}

function getEntriesRef(userId) {
    return collection(db, USERS_COLLECTION, userId, LOGS_COLLECTION);
}

function getEntryRef(userId, entryId) {
    return doc(getEntriesRef(userId), entryId);
}

function getRatingRef(entryId) {
    return doc(db, RATINGS_COLLECTION, entryId);
}

function createRating(userId, entry) {
    return {
        quizId: entry.quizId,
        userId: userId,
        teamName: entry.teamName,
        date: entry.date,
        rating: entry.rating,
        review: entry.review,
    };
}

function toLogEntry(entryDocument) {
    const entry = entryDocument.data();
    return {...entry, id: entryDocument.id, date: entry.date.toDate()};
}
