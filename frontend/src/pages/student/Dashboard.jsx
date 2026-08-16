import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Clock3, FileCheck2, PlayCircle, Sparkles, Target, Trophy, TrendingUp, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';

const initialCourses = [
  {
    id: 'course-1',
    title: 'Full-Stack Web Development Bootcamp',
    instructor: 'Asha Yusuf',
    progress: 65,
    duration: '12 hours',
    lessons: 42,
    level: 'Intermediate',
    thumbnail: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80',
    paymentStatus: 'Approved',
  },
  {
    id: 'course-2',
    title: 'Data Science Essentials',
    instructor: 'Mohamed Ali',
    progress: 42,
    duration: '8 hours',
    lessons: 31,
    level: 'Beginner',
    thumbnail: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=900&q=80',
    paymentStatus: 'Pending Approval',
  },
];

const recommendedCourses = [
  { title: 'React Mastery', subtitle: 'Build scalable interfaces', tag: 'Popular' },
  { title: 'UI/UX Design Basics', subtitle: 'Design better learning flows', tag: 'New' },
];

const certificates = [
  { id: 'cert-1', title: 'Frontend Foundations', date: 'Apr 22, 2026' },
  { id: 'cert-2', title: 'Web Security Basics', date: 'Jun 10, 2026' },
];

function Dashboard() {
  const [courses, setCourses] = useState(initialCourses);
  const [feedback, setFeedback] = useState('Continue your latest lesson to keep the momentum going.');

  const completedCount = useMemo(() => courses.filter((course) => course.progress >= 100).length, [courses]);
  const totalHours = useMemo(() => courses.reduce((sum, course) => sum + course.progress / 20, 0).toFixed(1), [courses]);
  const activeCourse = courses[0];

  const advanceCourse = (courseId) => {
    setCourses((current) => current.map((course) => course.id === courseId ? { ...course, progress: Math.min(course.progress + 10, 100) } : course));
    setFeedback('Progress updated. You are one step closer to completion.');
  };

  return (
    <div className="space-y-6">
      <Card className="overflow-hidden border border-primary-100 bg-gradient-to-br from-primary-700 via-primary-600 to-accent-500 p-0 text-white shadow-[0_24px_70px_-30px_rgba(15,23,42,0.45)]">
        <div className="flex flex-col gap-6 p-6 lg:flex-row lg:items-end lg:justify-between lg:p-8">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-sm font-medium backdrop-blur">
              <Sparkles className="h-4 w-4" />
              Welcome back, Amina
            </div>
            <div>
              <h1 className="text-3xl font-semibold">Your learning journey looks strong today.</h1>
              <p className="mt-2 text-sm text-primary-50">
                Pick up where you left off and stay focused with a clear view of your progress, next steps, and new recommendations.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to={`/learn/${activeCourse.id}`}>
                <Button size="sm">Continue learning</Button>
              </Link>
              <Link to="/courses">
                <Button variant="outline" size="sm" className="bg-white/10 text-white hover:bg-white/20">
                  Browse catalog
                </Button>
              </Link>
            </div>
          </div>
          <div className="w-full rounded-[24px] border border-white/20 bg-white/10 p-4 backdrop-blur lg:max-w-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-primary-100">Current focus</p>
                <p className="text-lg font-semibold">{activeCourse.title}</p>
              </div>
              <div className="rounded-2xl bg-white/15 p-3">
                <TrendingUp className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-4 h-2 rounded-full bg-white/20">
              <div className="h-2 rounded-full bg-white" style={{ width: `${activeCourse.progress}%` }} />
            </div>
            <div className="mt-3 flex items-center justify-between text-sm text-primary-50">
              <span>{activeCourse.progress}% completed</span>
              <span>{activeCourse.duration}</span>
            </div>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[1.7fr_0.9fr]">
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-slate-900">Continue learning</h2>
            <Link to="/courses" className="text-sm font-semibold text-primary-600">Explore more</Link>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {courses.map((course) => (
              <Card key={course.id} className="overflow-hidden bg-white/90 p-0">
                <img src={course.thumbnail} alt={course.title} className="h-36 w-full object-cover" />
                <div className="space-y-4 p-5">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">{course.title}</h3>
                      <p className="mt-1 text-sm text-slate-500">By {course.instructor}</p>
                    </div>
                    <Badge variant={course.paymentStatus === 'Approved' ? 'approved' : course.paymentStatus === 'Rejected' ? 'rejected' : 'pending'}>
                      {course.paymentStatus}
                    </Badge>
                  </div>

                  <div className="flex flex-wrap gap-2 text-sm text-slate-500">
                    <span className="rounded-full bg-slate-100 px-3 py-1">{course.level}</span>
                    <span className="rounded-full bg-slate-100 px-3 py-1">{course.lessons} lessons</span>
                    <span className="rounded-full bg-slate-100 px-3 py-1">{course.duration}</span>
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between text-sm text-slate-500">
                      <span>Progress</span>
                      <span>{course.progress}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-200">
                      <div className="h-2 rounded-full bg-primary-600" style={{ width: `${course.progress}%` }} />
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Link to={`/learn/${course.id}`}>
                      <Button size="sm">Continue</Button>
                    </Link>
                    <Button variant="outline" size="sm" onClick={() => advanceCourse(course.id)}>
                      +10%
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <Card title="Learning goals" subtitle="Stay on track with your next milestones">
            <div className="space-y-3">
              <div className="flex items-center gap-3 rounded-2xl bg-primary-50 p-3">
                <Target className="h-5 w-5 text-primary-600" />
                <div>
                  <p className="font-semibold text-slate-900">Complete 2 lessons this week</p>
                  <p className="text-sm text-slate-500">A steady pace builds confidence.</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-emerald-50 p-3">
                <ShieldCheck className="h-5 w-5 text-emerald-600" />
                <div>
                  <p className="font-semibold text-slate-900">Certificate verification</p>
                  <p className="text-sm text-slate-500">Admin-approved certificates appear here once verified.</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-accent-50 p-3">
                <Clock3 className="h-5 w-5 text-accent-600" />
                <div>
                  <p className="font-semibold text-slate-900">Practice exam review</p>
                  <p className="text-sm text-slate-500">Prepare for the next assessment.</p>
                </div>
              </div>
            </div>
          </Card>

          <Card title="Recommended for you" subtitle="Fresh content tailored to your goals">
            <div className="space-y-3">
              {recommendedCourses.map((item) => (
                <div key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-semibold text-slate-900">{item.title}</p>
                      <p className="text-sm text-slate-500">{item.subtitle}</p>
                    </div>
                    <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-primary-700">{item.tag}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Certificates" subtitle="Completed learning milestones">
            <div className="space-y-3">
              {certificates.map((certificate) => (
                <div key={certificate.id} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-3">
                  <div>
                    <p className="font-semibold text-slate-900">{certificate.title}</p>
                    <p className="text-sm text-slate-500">Issued {certificate.date}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link to={`/certificate/${certificate.id}`}>
                      <Button variant="outline" size="sm">View</Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </section>
      </div>

      <div className="rounded-[24px] border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-primary-50 p-3">
              <Trophy className="h-5 w-5 text-primary-600" />
            </div>
            <div>
              <p className="font-semibold text-slate-900">Keep your streak alive</p>
              <p className="text-sm text-slate-500">{feedback}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700">{completedCount} completed</div>
            <div className="rounded-2xl bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700">{totalHours}h studied</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
