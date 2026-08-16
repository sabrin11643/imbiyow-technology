import { useMemo, useState } from 'react';
import { ArrowLeft, CheckCircle2, Clock3, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';

const questions = [
  {
    id: 1,
    prompt: 'Which hook is used to manage state in a functional component?',
    options: ['useEffect', 'useState', 'useMemo', 'useContext'],
    answer: 'useState',
  },
  {
    id: 2,
    prompt: 'What does a React component return?',
    options: ['A JSON object', 'A string', 'JSX', 'A database record'],
    answer: 'JSX',
  },
  {
    id: 3,
    prompt: 'Which tool is commonly used to style a React app quickly?',
    options: ['Axios', 'Tailwind CSS', 'MongoDB', 'Express'],
    answer: 'Tailwind CSS',
  },
];

function ExamView() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [statusMessage, setStatusMessage] = useState('Choose the best answer and continue.');

  const currentQuestion = questions[currentIndex];
  const score = useMemo(() => {
    if (!submitted) return 0;
    const correct = questions.reduce((total, question) => total + (answers[question.id] === question.answer ? 1 : 0), 0);
    return Math.round((correct / questions.length) * 100);
  }, [answers, submitted]);

  const selectAnswer = (value) => {
    setAnswers((current) => ({ ...current, [currentQuestion.id]: value }));
    setStatusMessage('Answer saved — you can move to the next question.');
  };

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setStatusMessage('Question saved. Keep going!');
    }
  };

  const previousQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const submitExam = () => {
    setSubmitted(true);
    setStatusMessage('Exam submitted. Review your results below.');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between rounded-[32px] border border-slate-200 bg-white/80 p-5 shadow-glow">
        <div>
          <Link to="/student/dashboard" className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600">
            <ArrowLeft className="h-4 w-4" />
            Return to dashboard
          </Link>
          <h1 className="mt-2 text-2xl font-semibold text-slate-900">React Fundamentals Exam</h1>
          <p className="text-sm text-slate-500">Answer each question and review your result once you submit.</p>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
          <Clock3 className="h-5 w-5 text-primary-600" />
          <div>
            <p className="text-sm text-slate-500">Time left</p>
            <p className="font-semibold text-slate-900">12:45</p>
          </div>
        </div>
      </div>

      {submitted ? (
        <Card title="Results summary" subtitle="Pass threshold is 70%">
          <div className="space-y-4">
            <div className="rounded-3xl bg-primary-50 p-6 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-600">Your score</p>
              <p className="mt-2 text-5xl font-semibold text-slate-900">{score}%</p>
              <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm font-semibold text-slate-700">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                {score >= 70 ? 'Pass' : 'Needs review'}
              </div>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
              <div className="flex items-center gap-2 font-semibold text-slate-900">
                <ShieldCheck className="h-4 w-4 text-primary-600" /> Certificate eligibility
              </div>
              <p className="mt-2">{score >= 70 ? 'You are eligible for a certificate once admin verifies your results.' : 'You can retake the exam to improve your score and unlock your certificate.'}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button onClick={() => { setSubmitted(false); setAnswers({}); setCurrentIndex(0); setStatusMessage('Choose the best answer and continue.'); }}>Retake exam</Button>
              <Link to="/certificate/exam-certificate">
                <Button variant="outline">View certificate</Button>
              </Link>
            </div>
          </div>
        </Card>
      ) : (
        <Card title={`Question ${currentIndex + 1} of ${questions.length}`} subtitle={currentQuestion.prompt}>
          <div className="mb-4 rounded-2xl border border-primary-100 bg-primary-50 px-4 py-3 text-sm text-primary-700">
            {statusMessage}
          </div>
          <div className="space-y-3">
            {currentQuestion.options.map((option) => (
              <label key={option} className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-3 ${answers[currentQuestion.id] === option ? 'border-primary-500 bg-primary-50' : 'border-slate-200 bg-white'}`}>
                <input type="radio" name={currentQuestion.id} value={option} checked={answers[currentQuestion.id] === option} onChange={() => selectAnswer(option)} />
                <span className="text-sm font-medium text-slate-700">{option}</span>
              </label>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="outline" onClick={previousQuestion} disabled={currentIndex === 0}>Previous</Button>
            {currentIndex < questions.length - 1 ? (
              <Button onClick={nextQuestion}>Next</Button>
            ) : (
              <Button onClick={submitExam}>Submit exam</Button>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}

export default ExamView;
