import {useEffect, useState} from 'react';
import {StyleSheet, Text, View, Pressable} from 'react-native';
import {onAuthStateChanged, signOut} from 'firebase/auth';
import {auth} from '../../../services/firebase';
import LoginForm from "../../../components/LoginForm";

export default function LogbookScreen() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        return onAuthStateChanged(auth, setUser);
    }, []);

    function handleLogOut() {
        return signOut(auth)
    }


    return (
        <View style={styles.screen}>
            {user ? (
                <View style={styles.loggedIn}>
                    <Text>Logged in as {user.email}</Text>
                    <Pressable onPress={handleLogOut}>
                        <Text style={styles.logOut}>Log out</Text>
                    </Pressable>
                </View>
            ) : <LoginForm/>}
        </View>
    );
}


const styles = StyleSheet.create({
    screen: {flex: 1, padding: 16},
    loggedIn: {gap: 12},
    logOut: {color: '#9A3412', fontWeight: '600'},
});
