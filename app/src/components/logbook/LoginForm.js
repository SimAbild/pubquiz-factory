import {Pressable, StyleSheet, Text} from 'react-native';
import useLoginForm from '@/hooks/useLoginForm';
import Button from '@/shared/components/Button';
import Card from '@/shared/components/Card';
import TextField from '@/shared/components/TextField';
import {COLORS} from '@/shared/themeConstants';

const LOG_IN_TEXTS = {
    title: 'Log in to continue',
    buttonTitle: 'Log in',
    switchQuestion: 'No account? ',
    switchLink: 'Create one',
};

const CREATE_ACCOUNT_TEXTS = {
    title: 'Create an account',
    buttonTitle: 'Create account',
    switchQuestion: 'Have an account? ',
    switchLink: 'Log in',
};

export default function LoginForm() {
    const form = useLoginForm();
    const texts = form.isCreatingAccount ? CREATE_ACCOUNT_TEXTS : LOG_IN_TEXTS;

    return (
        <Card style={styles.form}>
            <Text style={styles.title}>{texts.title}</Text>
            <TextField
                label="Email"
                placeholder="you@example.com"
                value={form.email}
                onChangeText={form.setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
            />
            <TextField
                label="Password"
                placeholder="At least 6 characters"
                value={form.password}
                onChangeText={form.setPassword}
                secureTextEntry
            />
            {form.error && <Text style={styles.error}>{form.error}</Text>}
            <Button title={texts.buttonTitle} onPress={form.submit} />
            <Pressable onPress={form.switchMode}>
                <Text style={styles.switchText}>
                    {texts.switchQuestion}
                    <Text style={styles.switchLink}>{texts.switchLink}</Text>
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
