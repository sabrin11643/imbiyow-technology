import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ChevronDown, ChevronRight, CheckCircle2, Circle, PlayCircle, BookOpen, Star, Sparkles, Clock3, Trophy } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import { getLessons, getProgress, getSections, updateProgress } from '../../lib/api';

const curriculum = [
  {
    id: 'sec-1',
    title: 'Introduction',
    lessons: [
      { id: 'lesson-1', title: 'Welcome and setup', videoId: 'aqvD3du8z1w', description: 'Get oriented with the course goals and platform navigation.', completed: true },
      { id: 'lesson-2', title: 'Building your first component', videoId: 'vfd0h6V7nK4', description: 'Create a reusable React component and understand props.', completed: false },
    ],
  },
  {
    id: 'sec-2',
    title: 'React patterns',
    lessons: [
      { id: 'lesson-3', title: 'State management basics', videoId: '2iZvM0Kg0v8', description: 'Learn how state flows through a modern UI.', completed: false },
      { id: 'lesson-4', title: 'Fetching and rendering data', videoId: 'sBws8MSXN7A', description: 'Connect the UI to an API and display dynamic content.', completed: false },
    ],
  },
];

const getVideoId = (url) => url?.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([A-Za-z0-9_-]{11})/)?.[1] || 'aqvD3du8z1w';

function Classroom() {
  const { courseId } = useParams();
  const [loadedCurriculum, setLoadedCurriculum] = useState([]);
  const [activeSection, setActiveSection] = useState('sec-1');
  const [activeLessonIndex, setActiveLessonIndex] = useState(0);
  const [completedLessons, setCompletedLessons] = useState(['lesson-1']);
  const [activeTab, setActiveTab] = useState('overview');
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([
    { id: 1, author: 'Salma', text: 'The walkthrough was clear and the pacing felt great.' },
  ]);
  const [review, setReview] = useState({ rating: 5, text: '' });
  const [sessionMessage, setSessionMessage] = useState('Keep going — your next lesson is ready.');

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const sections = await getSections(courseId);
        const populated = await Promise.all(sections.map(async (section) => ({ id: section._id, title: section.title, lessons: (await getLessons(section._id)).map((lesson) => ({ id: lesson._id, title: lesson.title, videoId: getVideoId(lesson.youtubeUrl), description: lesson.description || 'Continue this lesson and practise the new skill.' })) })));
        const savedProgress = await getProgress(courseId).catch(() => ({ completedLessons: [] }));
        if (mounted && populated.some((section) => section.lessons.length)) {
          setLoadedCurriculum(populated); setActiveSection(populated[0].id); setActiveLessonIndex(0);
          setCompletedLessons(savedProgress.completedLessons || []); setSessionMessage('Your course is ready. Pick a lesson and start learning.');
        }
      } catch { if (mounted) setSessionMessage('Showing the course preview. Published lessons will appear here automatically.'); }
    })();
    return () => { mounted = false; };
  }, [courseId]);

  const activeCurriculum = loadedCurriculum.length ? loadedCurriculum : curriculum;
  const flatLessons = useMemo(() => activeCurriculum.flatMap((section) => section.lessons), [activeCurriculum]);
  const activeLesson = flatLessons[activeLessonIndex];
  const progress = Math.round((completedLessons.length / flatLessons.length) * 100);
  const nextLesson = flatLessons[activeLessonIndex + 1];

  const toggleLessonCompletion = async () => {
    const wasCompleted = completedLessons.includes(activeLesson.id);
    setCompletedLessons((current) => {
      const next = current.includes(activeLesson.id) ? current.filter((id) => id !== activeLesson.id) : [...current, activeLesson.id];
      setSessionMessage(next.includes(activeLesson.id) ? 'Lesson marked complete. Great work!' : 'Lesson reopened — you can continue anytime.');
      return next;
    });
    if (!wasCompleted && !activeLesson.id.startsWith('lesson-')) {
      try { const saved = await updateProgress({ courseId, lessonId: activeLesson.id }); setCompletedLessons(saved.completedLessons); }
      catch { setSessionMessage('Lesson marked complete on this device. Sign in to save it to your account.'); }
    }
  };

  const addComment = (event) => {
    event.preventDefault();
    if (!comment.trim()) return;
    setComments((current) => [...current, { id: Date.now(), author: 'You', text: comment }]);
    setComment('');
    setSessionMessage('Comment posted successfully.');
  };

  return (
    <div className="space-y-6">
      <div className="rounded-[32px] border border-slate-200 bg-white p-5 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <Link to="/student/dashboard" className="inline-flex items-center gap-2 text-sm font-semibold text-primary-600">
                <ArrowLeft className="h-4 w-4" />
                Back to dashboard
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-primary-50 p-3">
                <BookOpen className="h-5 w-5 text-primary-600" />
              </div>
              <div>
                <h1 className="text-2xl font-semibold text-slate-900">Full-Stack Web Development Bootcamp</h1>
                <p className="mt-1 text-sm text-slate-500">Asha Yusuf • 4 lessons • Beginner-friendly</p>
              </div>
            </div>
          </div>
          <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-3">
            <p className="text-sm text-slate-500">Your progress</p>
            <div className="mt-2 h-2 w-44 rounded-full bg-slate-200">
              <div className="h-2 rounded-full bg-primary-600" style={{ width: `${progress}%` }} />
            </div>
            <p className="mt-2 text-lg font-semibold text-slate-900">{progress}% complete</p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.7fr_0.9fr]">
        <div className="space-y-6">
          <Card className="overflow-hidden border-slate-900 bg-slate-950 p-0 shadow-[0_24px_65px_-30px_rgba(15,23,42,0.8)]">
            <div className="flex items-center justify-between bg-slate-900 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-300"><span className="flex items-center gap-2"><span className="h-2 w-2 animate-pulse rounded-full bg-red-400" /> Lesson player</span><span className="flex items-center gap-1 text-slate-400"><Clock3 className="h-3.5 w-3.5" /> Learn at your pace</span></div>
            <div className="aspect-video bg-black">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube.com/embed/${activeLesson.videoId}`}
                title={activeLesson.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="space-y-4 bg-white p-5">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary-600">Now playing</p>
                  <h2 className="text-xl font-semibold text-slate-900">{activeLesson.title}</h2>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => setActiveLessonIndex((prev) => Math.max(prev - 1, 0))}>
                    Previous
                  </Button>
                  <Button size="sm" onClick={() => setActiveLessonIndex((prev) => Math.min(prev + 1, flatLessons.length - 1))}>
                    Next
                  </Button>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant={completedLessons.includes(activeLesson.id) ? 'secondary' : 'outline'} size="sm" onClick={toggleLessonCompletion}>
                  {completedLessons.includes(activeLesson.id) ? 'Completed' : 'Mark as complete'}
                </Button>
                <Badge variant="approved">Live lesson</Badge>
              </div>
              <div className="rounded-2xl border border-primary-100 bg-primary-50 p-3 text-sm text-primary-700">
                {sessionMessage}
              </div>
              {nextLesson && <button type="button" onClick={() => setActiveLessonIndex((current) => current + 1)} className="flex w-full items-center justify-between rounded-2xl bg-slate-900 px-4 py-3 text-left text-white transition hover:bg-primary-700"><span><span className="block text-xs font-semibold uppercase tracking-wider text-primary-200">Up next</span><span className="mt-1 block font-semibold">{nextLesson.title}</span></span><ChevronRight className="h-5 w-5" /></button>}
              {progress === 100 && <div className="flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-900"><Trophy className="h-6 w-6 text-amber-500" /><div><p className="font-semibold">Course complete!</p><p className="text-sm">Excellent work — you finished every lesson.</p></div></div>}
            </div>
          </Card>

          <Card title="Lesson materials" subtitle="Explore resources and connect with peers">
            <div className="flex gap-2 border-b border-slate-200 pb-3">
              {['overview', 'qa', 'reviews'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-full px-3 py-2 text-sm font-semibold ${activeTab === tab ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-600'}`}
                >
                  {tab === 'overview' ? 'Overview' : tab === 'qa' ? 'Q&A' : 'Reviews'}
                </button>
              ))}
            </div>

            {activeTab === 'overview' && (
              <div className="mt-4 space-y-3">
                <p className="text-sm text-slate-600">{activeLesson.description}</p>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="mb-2 flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-primary-600" />
                    <p className="font-semibold text-slate-900">Downloadable resources</p>
                  </div>
                  <ul className="space-y-2 text-sm text-slate-600">
                    <li>• Starter template for the lesson</li>
                    <li>• Practice checklist and reflection guide</li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'qa' && (
              <div className="mt-4 space-y-4">
                <form className="space-y-3" onSubmit={addComment}>
                  <textarea
                    value={comment}
                    onChange={(event) => setComment(event.target.value)}
                    rows="3"
                    className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-primary-500"
                    placeholder="Ask a question or share a tip"
                  />
                  <Button type="submit" size="sm">Post comment</Button>
                </form>
                <div className="space-y-3">
                  {comments.map((item) => (
                    <div key={item.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                      <p className="font-semibold text-slate-900">{item.author}</p>
                      <p className="mt-1 text-sm text-slate-600">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="mt-4 space-y-4">
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button key={star} type="button" onClick={() => setReview({ ...review, rating: star })}>
                      <Star className={`h-5 w-5 ${star <= review.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} />
                    </button>
                  ))}
                </div>
                <textarea
                  value={review.text}
                  onChange={(event) => setReview({ ...review, text: event.target.value })}
                  rows="3"
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-primary-500"
                  placeholder="Leave a review about this lesson"
                />
                <Button size="sm" onClick={() => { setSessionMessage('Review submitted — thanks for helping others learn.'); }}>Submit review</Button>
              </div>
            )}
          </Card>
        </div>

        <aside className="space-y-4">
          <Card title="Course content" subtitle="Structured lessons and sections">
            <div className="space-y-3">
              {activeCurriculum.map((section) => (
                <div key={section.id} className="rounded-2xl border border-slate-200 p-3">
                  <button type="button" className="flex w-full items-center justify-between text-left" onClick={() => setActiveSection(section.id)}>
                    <span className="font-semibold text-slate-900">{section.title}</span>
                    {activeSection === section.id ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                  </button>
                  {activeSection === section.id && (
                    <div className="mt-3 space-y-2">
                      {section.lessons.map((lesson) => {
                        const globalIndex = flatLessons.findIndex((item) => item.id === lesson.id);
                        const isActive = activeLesson.id === lesson.id;
                        return (
                          <button
                            key={lesson.id}
                            type="button"
                            onClick={() => setActiveLessonIndex(globalIndex)}
                            className={`flex w-full items-center justify-between rounded-2xl border p-2 text-left ${isActive ? 'border-primary-500 bg-primary-50' : 'border-slate-200 bg-white'}`}
                          >
                            <div className="flex items-center gap-2">
                              {completedLessons.includes(lesson.id) ? <CheckCircle2 className="h-4 w-4 text-emerald-500" /> : <Circle className="h-4 w-4 text-slate-400" />}
                              <div>
                                <p className="text-sm font-semibold text-slate-900">{lesson.title}</p>
                                <p className="text-xs text-slate-500">{lesson.description}</p>
                              </div>
                            </div>
                            <PlayCircle className="h-4 w-4 text-primary-600" />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Card>

          <Card title="Support" subtitle="Keep learning momentum">
            <div className="space-y-3 text-sm text-slate-600">
              <div className="rounded-2xl bg-slate-50 p-3">Ask questions in the Q&A tab whenever a lesson feels unclear.</div>
              <div className="rounded-2xl bg-slate-50 p-3">Use the review panel to share your experience and help others.</div>
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}

export default Classroom;
