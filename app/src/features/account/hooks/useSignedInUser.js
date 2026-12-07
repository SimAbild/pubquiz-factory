import {useEffect, useState} from 'react';
import {getSignedInUser, listenToSignedInUser} from '@/features/account/api/authService';

export default function useSignedInUser() {
    const [user, setUser] = useState(getSignedInUser);

    useEffect(() => {
        return listenToSignedInUser(setUser);
    }, []);

    return user;
}
