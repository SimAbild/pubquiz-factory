import {useEffect, useState} from 'react';
import {listenToRatings} from '../services/ratings';

export default function useRatings() {
    const [ratings, setRatings] = useState([]);

    useEffect(() => {
        return listenToRatings(setRatings);
    }, []);

    return ratings;
}
