import {useEffect, useState} from 'react';
import {listenToRatings} from '@/features/quizzes/api/ratingService';

export default function useRatings() {
    const [ratings, setRatings] = useState([]);

    useEffect(() => {
        return listenToRatings(setRatings);
    }, []);

    return ratings;
}
