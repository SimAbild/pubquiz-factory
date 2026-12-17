import {useState} from 'react';
import {createAccount, logIn} from '@/features/account/api/authService';
import {getCreateAccountErrorMessage, getLogInErrorMessage} from '@/features/account/logic/authFormatting';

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
            setError(
                isCreatingAccount ? getCreateAccountErrorMessage(authError) : getLogInErrorMessage(authError),
            );
        }
    }

    return {
        email,
        setEmail,
        password,
        setPassword,
        error,
        isCreatingAccount,
        toggleCreatingAccount,
        logInOrCreateAccount,
    };
}
