import {useState} from 'react';
import {createAccount, logIn} from '@/features/account/logic/authService';

const AUTH_ERROR_MESSAGES = {
    logIn: 'Wrong email or password',
    createAccount: 'Could not create account. Check the email and make sure the password has at least 6 characters',
};

export default function useLoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [isCreatingAccount, setIsCreatingAccount] = useState(false);

    function toggleCreatingAccount() {
        setIsCreatingAccount(!isCreatingAccount);
        setError(null);
    }

    async function logInOrCreateAccount() {
        const authenticate = isCreatingAccount ? createAccount : logIn;
        setError(null);
        try {
            await authenticate(email, password);
        } catch (authError) {
            console.warn('Could not log in or create account', authError);
            setError(isCreatingAccount ? AUTH_ERROR_MESSAGES.createAccount : AUTH_ERROR_MESSAGES.logIn);
        }
    }

    return {email, setEmail, password, setPassword, error, isCreatingAccount, toggleCreatingAccount, logInOrCreateAccount};
}
