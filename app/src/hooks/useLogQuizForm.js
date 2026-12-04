import {useState} from 'react';
import {RECENT_QUIZ_DATES_SHOWN} from '../constants/logbook';
import {saveLogEntry} from '../services/logbook';
import {getAllQuizzes} from '../services/quizzes';
import {createLogEntry, getSaveErrorMessage, validateLogEntry} from '../utils/logEntry';
import {getLatestQuizDate, getQuizById, getRecentQuizDates, sortQuizzesByName} from '../utils/quizzes';

const EMPTY_FIELDS = {ownQuizName: '', placement: '', teamName: '', rating: null, review: ''};

export default function useLogQuizForm({userId, initialQuizId, onSaved}) {
    const quizzes = sortQuizzesByName(getAllQuizzes());
    const [selectedQuizId, setSelectedQuizId] = useState(initialQuizId);
    const [isNamingOwnQuiz, setIsNamingOwnQuiz] = useState(false);
    const [fields, setFields] = useState(() => ({
        ...EMPTY_FIELDS,
        date: getLatestQuizDate(getQuizById(quizzes, initialQuizId)),
    }));
    const [error, setError] = useState(null);
    const [isSaving, setIsSaving] = useState(false);

    const selectedQuiz = getQuizById(quizzes, selectedQuizId);
    const quizDates = getRecentQuizDates(selectedQuiz, RECENT_QUIZ_DATES_SHOWN);

    function changeField(fieldName, value) {
        setFields((currentFields) => ({...currentFields, [fieldName]: value}));
    }

    function selectQuiz(quizId) {
        setSelectedQuizId(quizId);
        setIsNamingOwnQuiz(false);
        changeField('date', getLatestQuizDate(getQuizById(quizzes, quizId)));
    }

    function selectOwnQuiz() {
        setSelectedQuizId(null);
        setIsNamingOwnQuiz(true);
    }

    async function save() {
        const entry = createLogEntry({quiz: selectedQuiz, ...fields});
        const validationError = validateLogEntry(entry);
        if (validationError) {
            setError(validationError);
            return;
        }

        setError(null);
        setIsSaving(true);
        try {
            await saveLogEntry(userId, entry);
            onSaved();
        } catch (saveError) {
            console.warn('Could not save log entry', saveError);
            setError(getSaveErrorMessage(saveError));
            setIsSaving(false);
        }
    }

    return {
        quizzes,
        selectedQuiz,
        quizDates,
        isNamingOwnQuiz,
        fields,
        changeField,
        selectQuiz,
        selectOwnQuiz,
        save,
        error,
        isSaving,
    };
}
