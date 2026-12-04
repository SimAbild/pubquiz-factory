import {collection, doc, writeBatch} from 'firebase/firestore';
import {db} from './firebase';

export async function saveLogEntry(userId, entry) {
    const entryRef = doc(collection(db, 'users', userId, 'entries'));
    const batch = writeBatch(db);
    batch.set(entryRef, entry);
    if (entry.quizId !== null) {
        batch.set(doc(db, 'ratings', entryRef.id), createRating(userId, entry));
    }
    await batch.commit();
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
