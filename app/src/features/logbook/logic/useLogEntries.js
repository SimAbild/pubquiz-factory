import {useEffect, useState} from 'react';
import {listenToLogEntries} from '@/features/logbook/logic/logService';

export default function useLogEntries(userId) {
    const [entries, setEntries] = useState([]);

    useEffect(() => {
        if (!userId) {
            return undefined;
        }
        return listenToLogEntries(userId, setEntries);
    }, [userId]);

    return userId ? entries : [];
}
