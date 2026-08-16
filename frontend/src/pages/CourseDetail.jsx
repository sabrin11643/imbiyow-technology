import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Play, Star, Clock3, CheckCircle2, ChevronRight, BookOpen, UserCircle2, BadgeCheck } from 'lucide-react';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import PaymentModal from '../components/student/PaymentModal';
import { createEnrollment, createPayment, getCourse, getLessons, getReviews, getSections } from '../lib/api';

const curriculum = [
  {
    title: 'Introduction to Modern Frontend Development',
    lessons: [{ name: 'Why React?', duration: '8 min', preview: true }, { name: 'Project setup', duration: '10 min', preview: false }]
  },
  {
    title: 'Design Systems and UI Patterns',
    lessons: [{ name: 'Reusable components', duration: '12 min', preview: true }, { name: 'Accessibility basics', duration: '15 min', preview: false }]
  }
];

const reviews = [
  { name: 'Farhia A.', rating: 5, text: 'The course structure is very clear and practical.' },
  { name: 'Yusuf D.', rating: 4, text: 'Loved the examples and the pacing was excellent.' }
];

function CourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [courseCurriculum, setCourseCurriculum] = useState([]);
  const [courseReviews, setCourseReviews] = useState([]);

  useEffect(() => {
    getCourse(id)
      .then(async (data) => {
        setCourse(data);
        const [sections, loadedReviews] = await Promise.all([getSections(id), getReviews(id)]);
        const populatedSections = await Promise.all(sections.map(async (section) => ({ ...section, lessons: await getLessons(section._id) })));
        setCourseCurriculum(populatedSections);
        setCourseReviews(loadedReviews);
      })
      .catch(() => setCourse(null));
  }, [id]);

  const displayedCurriculum = courseCurriculum.length ? courseCurriculum : curriculum;
  const displayedReviews = courseReviews.length ? courseReviews.map((review) => ({ name: review.userId?.fullName || 'Learner', rating: review.rating, text: review.comment || 'Completed this course.' })) : reviews;
  const totalLessons = displayedCurriculum.reduce((total, section) => total + section.lessons.length, 0);
  const averageRating = displayedReviews.reduce((total, review) => total + review.rating, 0) / displayedReviews.length;

  const handleEnroll = async () => {
    setPaymentOpen(true);
  };

  const handlePaymentSubmit = async ({ amount, method, phone, transactionId }) => {
    setLoading(true);
    setMessage('');
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('Please log in before enrolling.');
      }

      const payment = await createPayment({ courseId: id, amount, method, transactionId, phone });
      await createEnrollment({ courseId: id, paymentId: payment._id });
      setMessage('Enrollment request created successfully.');
      setPaymentOpen(false);
    } catch (err) {
      throw new Error(err.message || 'Enrollment failed');
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'curriculum', label: 'Curriculum' },
    { id: 'instructor', label: 'Instructor' },
    { id: 'reviews', label: 'Reviews' }
  ];

  return (
    <div className="space-y-8">
      <div className="rounded-[32px] border border-slate-200 bg-white/80 p-6 shadow-sm">
        <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
          <span>Home</span>
          <ChevronRight className="h-4 w-4" />
          <span>Courses</span>
          <ChevronRight className="h-4 w-4" />
          <span className="text-slate-900">Full-Stack Bootcamp</span>
        </div>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <Badge variant="category">{course?.category || 'Web Development'}</Badge>
            <h1 className="mt-4 text-3xl font-semibold text-slate-900">{course?.title || 'Full-Stack Web Development Bootcamp'}</h1>
            <p className="mt-3 max-w-2xl text-slate-600">{course?.description || 'Learn how to build modern responsive web apps from scratch with React, Node, and MongoDB.'}</p>
            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-slate-500">
              <span className="flex items-center gap-1"><Star className="h-4 w-4 fill-amber-400 text-amber-400" /> {averageRating.toFixed(1)} ({displayedReviews.length} reviews)</span>
              <span className="flex items-center gap-1"><UserCircle2 className="h-4 w-4" /> 12k enrolled</span>
              <span className="flex items-center gap-1"><Clock3 className="h-4 w-4" /> Last updated 2 weeks ago</span>
            </div>
          </div>
          <Card className="bg-slate-50/80 p-0">
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80" alt="Course preview" className="h-56 w-full rounded-t-[28px] object-cover" />
              <button onClick={() => setPreviewOpen(true)} className="absolute inset-0 flex items-center justify-center bg-slate-950/35 text-white">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-primary-600">
                  <Play className="h-7 w-7 fill-current" />
                </div>
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between">
                <p className="text-3xl font-semibold text-slate-900">${course?.price || 89}</p>
                <Badge variant="approved">Best Seller</Badge>
              </div>
              <Button className="mt-5 w-full" loading={loading} onClick={handleEnroll}>Enroll Now</Button>
              {message && <p className="mt-3 text-sm text-slate-600">{message}</p>}
              <ul className="mt-5 space-y-3 text-sm text-slate-600">
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> {totalLessons} lessons</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Certificate of completion</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-emerald-500" /> Lifetime access</li>
              </ul>
            </div>
          </Card>
        </div>
      </div>

      <div className="rounded-[32px] border border-slate-200 bg-white/80 p-6 shadow-sm">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`rounded-full px-4 py-2 text-sm font-medium ${activeTab === tab.id ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-700'}`}>
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-8">
          {activeTab === 'overview' && (
            <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">About this course</h2>
                <p className="mt-3 text-slate-600">This course covers the full lifecycle of building modern web applications using React, Express, and MongoDB, with best practices for UI design and team collaboration.</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
                    <h3 className="font-semibold text-slate-900">What you will learn</h3>
                    <ul className="mt-3 space-y-2 text-sm text-slate-600">
                      <li>• Build responsive interfaces</li>
                      <li>• Connect frontend to APIs</li>
                      <li>• Create reusable UI systems</li>
                    </ul>
                  </div>
                  <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
                    <h3 className="font-semibold text-slate-900">Prerequisites</h3>
                    <ul className="mt-3 space-y-2 text-sm text-slate-600">
                      <li>• Basic HTML & CSS</li>
                      <li>• Familiarity with JavaScript</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-6">
                <h3 className="font-semibold text-slate-900">Why students love it</h3>
                <ul className="mt-4 space-y-3 text-sm text-slate-600">
                  <li className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-primary-600" /> Project-based learning</li>
                  <li className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-primary-600" /> Downloadable resources</li>
                  <li className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 text-primary-600" /> Community support</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'curriculum' && (
            <div className="space-y-4">
              {displayedCurriculum.map((section, index) => (
                <div key={section._id || index} className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-slate-900">{section.title}</h3>
                    <Badge variant="pending">{section.lessons.length} lessons</Badge>
                  </div>
                  <ul className="mt-4 space-y-3">
                    {section.lessons.map((lesson) => (
                      <li key={lesson._id || lesson.name} className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 text-sm text-slate-600">
                        <span className="flex items-center gap-2"><BookOpen className="h-4 w-4" /> {lesson.title || lesson.name}</span>
                        <span className="flex items-center gap-2">
                          {lesson.preview && <Badge variant="approved">Preview</Badge>}
                          {lesson.duration}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'instructor' && (
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-100 text-primary-700">AF</div>
                <div>
                  <h3 className="font-semibold text-slate-900">Asha Yusuf</h3>
                  <p className="text-sm text-slate-500">Senior Product Engineer • 9+ years experience</p>
                </div>
              </div>
              <p className="mt-5 text-slate-600">Asha leads product engineering teams and has helped hundreds of learners transition into full-stack roles.</p>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-4">
              <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-6">
                <p className="text-sm font-semibold text-slate-700">Average rating</p>
                <div className="mt-3 flex items-center gap-3">
                  <span className="text-3xl font-semibold text-slate-900">4.9</span>
                  <div className="flex items-center gap-1 text-amber-400"><Star className="h-4 w-4 fill-current" /><Star className="h-4 w-4 fill-current" /><Star className="h-4 w-4 fill-current" /><Star className="h-4 w-4 fill-current" /><Star className="h-4 w-4 fill-current" /></div>
                </div>
              </div>
              {displayedReviews.map((review, index) => (
                <div key={`${review.name}-${index}`} className="rounded-[24px] border border-slate-200 bg-white p-5">
                  <div className="flex items-center gap-2 text-amber-400">
                    {Array.from({ length: review.rating }).map((_, idx) => <Star key={idx} className="h-4 w-4 fill-current" />)}
                  </div>
                  <p className="mt-3 text-slate-700">{review.text}</p>
                  <p className="mt-4 font-semibold text-slate-900">{review.name}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Modal open={previewOpen} onClose={() => setPreviewOpen(false)} title="Course Trailer Preview">
        <div className="aspect-video overflow-hidden rounded-[24px] border border-slate-200">
          <iframe className="h-full w-full" src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=0" title="Course trailer" allowFullScreen />
        </div>
      </Modal>

      <PaymentModal
        open={paymentOpen}
        onClose={() => setPaymentOpen(false)}
        courseTitle={course?.title || 'Course'}
        onSubmit={handlePaymentSubmit}
        loading={loading}
        defaultAmount={String(course?.price || 89)}
      />
    </div>
  );
}

export default CourseDetail;
