import {render, screen} from '@testing-library/react-native';
import QuizCard from '@/features/quizzes/ui/quizList/QuizCard';

const quiz = {
    id: 'test-quiz',
    venue: 'Test Bar',
    startTime: '20:00',
    priceDkk: 0,
    tags: ['Drop-in'],
};

test('the card shows the venue, start time, price and tag', async () => {
    await render(<QuizCard quiz={quiz} />);

    expect(screen.getByText('Test Bar')).toBeOnTheScreen();
    expect(screen.getByText('20:00')).toBeOnTheScreen();
    expect(screen.getByText('Free')).toBeOnTheScreen();
    expect(screen.getByText('Drop-in')).toBeOnTheScreen();
});
