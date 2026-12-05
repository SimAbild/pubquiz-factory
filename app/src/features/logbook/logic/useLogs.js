import {useEffect, useState} from 'react';
import {listenToLogs} from '@/features/logbook/logic/logService';

export default function useLogs(userId) {
    const [logs, setLogs] = useState([]);

    useEffect(() => {
        if (!userId) {
            return undefined;
        }
        return listenToLogs(userId, setLogs);
    }, [userId]);

    return userId ? logs : [];
}
