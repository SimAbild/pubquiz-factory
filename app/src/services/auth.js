import {
    createUserWithEmailAndPassword,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signOut,
} from 'firebase/auth';
import {auth} from '@/shared/services/firebaseService';

export function logIn(email, password) {
    return signInWithEmailAndPassword(auth, email, password);
}

export function createAccount(email, password) {
    return createUserWithEmailAndPassword(auth, email, password);
}

export function logOut() {
    return signOut(auth);
}

export function listenToSignedInUser(onChange) {
    return onAuthStateChanged(auth, onChange);
}

export function getSignedInUser() {
    return auth.currentUser;
}
