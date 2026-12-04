import {useState} from 'react';
import {AUTH_ERROR_MESSAGES} from '../constants/logbook';
import {createAccount, logIn} from '../services/auth';

export default function useLoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [isCreatingAccount, setIsCreatingAccount] = useState(false);

    function switchMode() {
        setIsCreatingAccount(!isCreatingAccount);
        setError(null);
    }

    async function submit() {
        const authenticate = isCreatingAccount ? createAccount : logIn;
        setError(null);
        try {
            await authenticate(email, password);
        } catch (authError) {
            console.warn('Could not log in or create account', authError);
            setError(isCreatingAccount ? AUTH_ERROR_MESSAGES.createAccount : AUTH_ERROR_MESSAGES.logIn);
        }
    }

    return {email, setEmail, password, setPassword, error, isCreatingAccount, switchMode, submit};
}
