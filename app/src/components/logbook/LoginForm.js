import {useState} from 'react';
import {Pressable, StyleSheet, Text, TextInput, View} from 'react-native';
import {signInWithEmailAndPassword, createUserWithEmailAndPassword} from 'firebase/auth';
import {auth} from '../services/firebase';

export default function LoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [isCreatingAccount, setIsCreatingAccount] = useState(false);

    async function handleLogIn() {
        setError(null);
        try {
            await signInWithEmailAndPassword(auth, email, password);
        } catch {
            setError('Wrong email or password');
        }
    }

    function switchMode() {
        setIsCreatingAccount(!isCreatingAccount);
        setError(null);
    }

    async function handleCreateAccount(){
        setError(null);
        try {
            await createUserWithEmailAndPassword(auth, email, password);
        } catch {
            setError('Could not create account. Check the email and make sure the password has at least 6 characters');
        }

    }

    return (
        <View style={styles.form}>
            <Text style={styles.title}>{isCreatingAccount ? 'Create an account' : 'Log in to continue'}</Text>
            <TextInput
                style={styles.input}
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
            />

            <TextInput
                style={styles.input}
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />

            {error && <Text style={styles.error}>{error}</Text>}

            <Pressable style={styles.button} onPress={isCreatingAccount ? handleCreateAccount : handleLogIn }>
                <Text style={styles.buttonText}>{isCreatingAccount ? 'Create account' : 'Log in'}</Text>
            </Pressable>

            <Pressable onPress={switchMode}>
                <Text style={styles.switchMode}>
                    {isCreatingAccount ? 'Have an account? Log in' : 'No account? Create one'}
                </Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    form: {gap: 12},
    title: {fontSize: 16, fontWeight: '600'},
    input: {borderWidth: 1, borderColor: '#E5DED3', borderRadius: 10, padding: 12, backgroundColor: 'white'},
    error: {color: '#B91C1C'},
    button: {backgroundColor: '#9A3412', borderRadius: 12, padding: 14, alignItems: 'center'},
    buttonText: {color: 'white', fontWeight: '600'},
    switchMode: {color: '#9A3412', fontWeight: '600', textAlign: 'center'},
});
