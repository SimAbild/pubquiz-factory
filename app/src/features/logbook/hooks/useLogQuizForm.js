import {useRef, useState} from 'react';
import {buildLogFromFormFields, getLogValidationError} from '@/features/logbook/logic/logForm';
import {
    formatQuizDropdownText,
    getPhotoErrorMessage,
    getSaveErrorMessage,
} from '@/features/logbook/logic/logFormatting';
import {generateNewLogId, saveLogAndRating} from '@/features/logbook/api/logService';
import {requestModelRetraining} from '@/features/logbook/api/modelTrainingService';
import {pickPhotos, uploadLogPhotos} from '@/features/logbook/api/photoService';
import {getAllQuizzes, getQuizById, sortQuizzesByName} from '@/features/quizzes/logic/quizCatalog';
import {getMostRecentQuizDateOrToday, getRecentQuizDates} from '@/features/quizzes/logic/quizSchedule';

const RECENT_QUIZ_DATES_SHOWN = 8;
const OWN_QUIZ_CHOICE = 'own-quiz';
const EMPTY_FIELDS = {ownQuizName: '', placement: '', teamName: '', rating: null, review: ''};

export default function useLogQuizForm({userId, initialQuizId, onSaved}) {
    const quizzes = sortQuizzesByName(getAllQuizzes());
    const [quizChoice, setQuizChoice] = useState(initialQuizId ?? null);
    const [fields, setFields] = useState(() => ({
        ...EMPTY_FIELDS,
        date: getMostRecentQuizDateOrToday(getQuizById(quizzes, initialQuizId)),
    }));
    const [photoUris, setPhotoUris] = useState([]);
    const [error, setError] = useState(null);
    const [isSaving, setIsSaving] = useState(false);
    const [isPickingPhotos, setIsPickingPhotos] = useState(false);
    const logIdRef = useRef(null);

    const isNamingOwnQuiz = quizChoice === OWN_QUIZ_CHOICE;
    const selectedQuiz = getQuizById(quizzes, quizChoice);
    const recentQuizDates = getRecentQuizDates(selectedQuiz, RECENT_QUIZ_DATES_SHOWN);
    const selectedQuizDays = selectedQuiz?.days ?? [];
    const quizDropdownText = formatQuizDropdownText(selectedQuiz, isNamingOwnQuiz);

    function changeField(fieldName, value) {
        setFields((currentFields) => ({...currentFields, [fieldName]: value}));
    }

    function selectQuizAndLatestDate(quizId) {
        setQuizChoice(quizId);
        changeField('date', getMostRecentQuizDateOrToday(getQuizById(quizzes, quizId)));
    }

    function selectNameYourOwn() {
        setQuizChoice(OWN_QUIZ_CHOICE);
    }

    async function pickAndAddPhotos(source) {
        setIsPickingPhotos(true);
        try {
            const imageUris = await pickPhotos(source);
            setPhotoUris((currentUris) => [...currentUris, ...imageUris]);
        } catch (photoError) {
            console.warn('Could not add photos', photoError);
            setError(getPhotoErrorMessage(photoError));
        } finally {
            setIsPickingPhotos(false);
        }
    }

    function removePickedPhoto(photoUri) {
        setPhotoUris((currentUris) => currentUris.filter((uri) => uri !== photoUri));
    }

    async function uploadPhotosAndSaveLog(log) {
        logIdRef.current ??= generateNewLogId(userId);
        await uploadLogPhotos(userId, logIdRef.current, photoUris);
        await saveLogAndRating(userId, logIdRef.current, log);
        if (log.quizId !== null) {
            requestModelRetraining();
        }
    }

    async function validateAndSaveLog() {
        const log = buildLogFromFormFields({quiz: selectedQuiz, ...fields});
        const validationError = getLogValidationError(log);
        if (validationError) {
            setError(validationError);
            return;
        }

        setError(null);
        setIsSaving(true);
        try {
            await uploadPhotosAndSaveLog(log);
            onSaved();
        } catch (saveError) {
            console.warn('Could not save log', saveError);
            setError(getSaveErrorMessage(saveError));
            setIsSaving(false);
        }
    }

    return {
        quizzes,
        selectedQuiz,
        selectedQuizDays,
        quizDropdownText,
        recentQuizDates,
        isNamingOwnQuiz,
        fields,
        changeField,
        selectQuizAndLatestDate,
        selectNameYourOwn,
        photoUris,
        pickAndAddPhotos,
        removePickedPhoto,
        validateAndSaveLog,
        error,
        isSaving,
        isPickingPhotos,
    };
}
