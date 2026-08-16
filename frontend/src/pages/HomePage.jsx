import { useEffect, useState } from 'react';
import { BookOpen, ShieldCheck, Sparkles, Star, Users, GraduationCap, Award, PlayCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import { getCourses } from '../lib/api';

const stats = [
  { label: 'Active Students', value: '25k+', icon: Users },
  { label: 'Courses', value: '300+', icon: BookOpen },
  { label: 'Success Rate', value: '96%', icon: ShieldCheck },
  { label: 'Expert Instructors', value: '120+', icon: Sparkles }
];

const categories = ['All', 'Web Development', 'Data Science', 'Cyber Security', 'Design'];

const fallbackCourses = [
  {
    _id: 'demo-1',
    title: 'Full-Stack Web Development Bootcamp',
    category: 'Web Development',
    price: 89,
    level: 'Intermediate',
    description: 'Build modern apps with React, Express, and MongoDB.',
    thumbnail: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80'
  },
  {
    _id: 'demo-2',
    title: 'Python for Data Science Essentials',
    category: 'Data Science',
    price: 69,
    level: 'Beginner',
    description: 'Gain practical data skills with Python and analysis projects.',
    thumbnail: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=900&q=80'
  },
  {
    _id: 'demo-3',
    title: 'Cyber Security Foundation Lab',
    category: 'Cyber Security',
    price: 79,
    level: 'Advanced',
    description: 'Learn core security principles and practical labs.',
    thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80'
  }
];

const reviews = [
  {
    name: 'Hassan M.',
    role: 'Frontend Developer',
    quote: 'The curriculum is practical and the explanations are super clear. I landed my first freelance project within weeks.' 
  },
  {
    name: 'Sagal I.',
    role: 'Data Analyst',
    quote: 'I loved the lessons and quizzes. The platform feels polished and easy to follow.'
  }
];

function HomePage() {
  const [courses, setCourses] = useState(fallbackCourses);

  useEffect(() => {
    getCourses()
      .then((data) => {
        if (Array.isArray(data)) {
          setCourses(data);
        } else if (Array.isArray(data.value)) {
          setCourses(data.value);
        }
      })
      .catch(() => setCourses(fallbackCourses));
  }, []);

  return (
    <div className="space-y-10">
      <section className="grid gap-8 rounded-[36px] border border-slate-200 bg-gradient-to-br from-primary-600 via-primary-500 to-accent-500 p-8 text-white shadow-glow lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
        <div className="flex flex-col justify-center">
          <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-white/30 bg-white/20 px-3 py-2 text-sm font-medium backdrop-blur">
            <Sparkles className="h-4 w-4" /> New learning experience for ambitious builders
          </div>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">Learn modern skills with world-class mentors.</h1>
          <p className="mt-4 max-w-xl text-lg text-primary-50">Join Imbiyow Technology to access curated courses, hands-on labs, quizzes, and certificates built for today’s digital careers.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/courses"><Button variant="secondary" className="bg-white text-primary-700 hover:bg-slate-100">Explore Courses</Button></Link>
            <Link to="/register"><Button variant="outline" className="border-white/40 bg-transparent text-white hover:bg-white/10">Get Started</Button></Link>
          </div>
        </div>
        <div className="relative min-h-[320px] overflow-hidden rounded-[32px] border border-white/20 bg-slate-950/15 p-6 backdrop-blur">
          <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border-[28px] border-white/10" />
          <div className="absolute -bottom-16 -left-12 h-52 w-52 rounded-full bg-accent-400/25 blur-2xl" />
          <div className="relative grid h-full gap-4">
            <div className="flex items-center justify-between rounded-3xl border border-white/20 bg-white/15 p-4 backdrop-blur">
              <div className="flex items-center gap-3"><div className="rounded-2xl bg-white p-3 text-primary-600"><GraduationCap className="h-6 w-6" /></div><div><p className="text-sm text-primary-50">Your next chapter</p><p className="font-semibold">Learn. Practice. Grow.</p></div></div>
              <PlayCircle className="h-7 w-7 text-white" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-3xl border border-white/20 bg-white/10 p-5"><BookOpen className="h-6 w-6 text-accent-200" /><p className="mt-6 text-2xl font-bold">300+</p><p className="text-sm text-primary-50">Practical courses</p></div>
              <div className="mt-8 rounded-3xl border border-white/20 bg-white/10 p-5"><Award className="h-6 w-6 text-accent-200" /><p className="mt-6 text-2xl font-bold">Build</p><p className="text-sm text-primary-50">skills that matter</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="bg-white/70 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-100 text-primary-700">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-2xl font-semibold text-slate-900">{stat.value}</p>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Popular categories</h2>
            <p className="text-sm text-slate-500">Choose the path that fits your goals</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Badge key={category} variant={category === 'All' ? 'approved' : 'category'} className="cursor-pointer px-4 py-2">{category}</Badge>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Featured courses</h2>
            <p className="text-sm text-slate-500">High-impact training for modern professionals</p>
          </div>
          <Link to="/courses" className="text-sm font-semibold text-primary-600">View all</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {courses.slice(0, 3).map((course) => (
            <Card key={course._id || course.id} className="overflow-hidden bg-white/80 p-0">
              <img src={course.thumbnail || course.image} alt={course.title} className="h-44 w-full object-cover" />
              <div className="space-y-4 p-6">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="category">{course.category}</Badge>
                  <span className="text-sm font-semibold text-accent-600">${course.price}</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{course.title}</h3>
                  <p className="mt-2 text-sm text-slate-500">{course.description}</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span>4.8</span>
                  <span>(120 reviews)</span>
                </div>
                <Link to={`/course/${course._id || course.id}`}><Button className="w-full">Enroll Now</Button></Link>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-4 rounded-[32px] border border-slate-200 bg-white/80 p-8">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold text-slate-900">What learners say</h2>
          <p className="text-sm text-slate-500">Trusted by students across Africa and beyond</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {reviews.map((review) => (
            <div key={review.name} className="rounded-[24px] border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-center gap-2 text-amber-400">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-slate-700">“{review.quote}”</p>
              <div className="mt-5">
                <p className="font-semibold text-slate-900">{review.name}</p>
                <p className="text-sm text-slate-500">{review.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default HomePage;
