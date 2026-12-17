import {collection, onSnapshot} from 'firebase/firestore';
import {db, RATINGS_COLLECTION} from '@/shared/api/firebaseService';

export function listenToRatings(onChange) {
    return onSnapshot(collection(db, RATINGS_COLLECTION), (snapshot) =>
        onChange(snapshot.docs.map(convertDocumentToRating)),
    );
}

function convertDocumentToRating(ratingDocument) {
    const rating = ratingDocument.data();
    return {...rating, id: ratingDocument.id, date: rating.date.toDate()};
}
