import {useEffect, useState} from 'react';
import {getSignedInUser, listenToSignedInUser} from '../services/auth';

export default function useSignedInUser() {
    const [user, setUser] = useState(getSignedInUser);

    useEffect(() => {
        return listenToSignedInUser(setUser);
    }, []);

    return user;
}
