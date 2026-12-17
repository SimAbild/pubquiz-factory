import {SUGGESTION_API_BASE_URL} from '@/features/logbook/api/suggestionService';
import {auth} from '@/shared/api/firebaseService';

const RETRAIN_URL = `${SUGGESTION_API_BASE_URL}/retrain`;

export async function requestModelRetraining() {
    try {
        const loginToken = await auth.currentUser.getIdToken();
        await fetch(RETRAIN_URL, {
            method: 'POST',
            headers: {'Content-Type': 'application/json', Authorization: `Bearer ${loginToken}`},
            body: '{}',
        });
    } catch (retrainError) {
        console.warn('Could not ask for model retraining', retrainError);
    }
}
