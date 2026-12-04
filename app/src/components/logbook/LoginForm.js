import {useState} from 'react';
import {Pressable, StyleSheet, Text} from 'react-native';
import {COLORS} from '../../constants/colors';
import {createAccount, logIn} from '../../services/auth';
import Button from '../shared/Button';
import Card from '../shared/Card';
import TextField from '../shared/TextField';

export default function LoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [isCreatingAccount, setIsCreatingAccount] = useState(false);

    async function handleLogIn() {
        setError(null);
        try {
            await logIn(email, password);
        } catch {
            setError('Wrong email or password');
        }
    }

    function switchMode() {
        setIsCreatingAccount(!isCreatingAccount);
        setError(null);
    }

    async function handleCreateAccount() {
        setError(null);
        try {
            await createAccount(email, password);
        } catch {
            setError('Could not create account. Check the email and make sure the password has at least 6 characters');
        }
    }

    return (
        <Card style={styles.form}>
            <Text style={styles.title}>{isCreatingAccount ? 'Create an account' : 'Log in to continue'}</Text>
            <TextField
                label="Email"
                placeholder="you@example.com"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
            />
            <TextField
                label="Password"
                placeholder="At least 6 characters"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />
            {error && <Text style={styles.error}>{error}</Text>}
            <Button
                title={isCreatingAccount ? 'Create account' : 'Log in'}
                onPress={isCreatingAccount ? handleCreateAccount : handleLogIn}
            />
            <Pressable onPress={switchMode}>
                <Text style={styles.switchText}>
                    {isCreatingAccount ? 'Have an account? ' : 'No account? '}
                    <Text style={styles.switchLink}>{isCreatingAccount ? 'Log in' : 'Create one'}</Text>
                </Text>
            </Pressable>
        </Card>
    );
}

const styles = StyleSheet.create({
    form: {gap: 14, padding: 20, borderRadius: 20},
    title: {fontSize: 18, fontWeight: '700', color: COLORS.text},
    error: {color: COLORS.error},
    switchText: {textAlign: 'center', fontSize: 14, color: COLORS.mutedText},
    switchLink: {fontWeight: '600', color: COLORS.primary},
});
