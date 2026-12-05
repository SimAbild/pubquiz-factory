import {collection, onSnapshot} from 'firebase/firestore';
import {db} from '@/shared/services/firebaseService';

export function listenToRatings(onChange) {
    return onSnapshot(collection(db, 'ratings'), (snapshot) => onChange(snapshot.docs.map(toRating)));
}

function toRating(ratingDocument) {
    const rating = ratingDocument.data();
    return {...rating, id: ratingDocument.id, date: rating.date.toDate()};
}
