import { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';
import { getCourses } from '../lib/api';

const fallbackCourses = [
  { _id: 'demo-1', title: 'React for Modern Teams', category: 'Web Development', level: 'Intermediate', price: 89, rating: 4.9, reviews: 845, thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80' },
  { _id: 'demo-2', title: 'Data Visualization with Python', category: 'Data Science', level: 'Beginner', price: 59, rating: 4.7, reviews: 611, thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=900&q=80' },
  { _id: 'demo-3', title: 'Networking and Cloud Security', category: 'Cyber Security', level: 'Advanced', price: 99, rating: 4.8, reviews: 528, thumbnail: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=900&q=80' },
  { _id: 'demo-4', title: 'UI Design Systems Essentials', category: 'Design', level: 'Beginner', price: 49, rating: 4.6, reviews: 331, thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80' }
];

const categories = ['All', 'Web Development', 'Data Science', 'Cyber Security', 'Design'];
const levels = ['Beginner', 'Intermediate', 'Advanced'];

function CourseCatalog() {
  const [courses, setCourses] = useState(fallbackCourses);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [sortBy, setSortBy] = useState('Popularity');
  const [priceRange, setPriceRange] = useState('all');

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

  const filteredCourses = useMemo(() => {
    const list = courses.filter((course) => {
      const matchesSearch = course.title.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
      const matchesLevel = selectedLevel === 'All' || course.level?.toLowerCase() === selectedLevel.toLowerCase();
      const price = Number(course.price || 0);
      const matchesPrice = priceRange === 'all' || (priceRange === 'under-60' && price < 60) || (priceRange === '60-90' && price >= 60 && price <= 90) || (priceRange === 'above-90' && price > 90);
      return matchesSearch && matchesCategory && matchesLevel && matchesPrice;
    });

    if (sortBy === 'Price Low to High') return list.sort((a, b) => a.price - b.price);
    if (sortBy === 'Price High to Low') return list.sort((a, b) => b.price - a.price);
    if (sortBy === 'Rating') return list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [search, selectedCategory, selectedLevel, sortBy, priceRange]);

  return (
    <div className="space-y-8">
      <div className="rounded-[32px] border border-slate-200 bg-white/80 p-6 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">Explore courses</h1>
            <p className="mt-2 text-sm text-slate-500">Discover the right course for your next milestone.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              <Search className="h-4 w-4 text-slate-400" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search courses" className="w-full bg-transparent outline-none sm:w-56" />
            </div>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none">
              <option>Popularity</option>
              <option>Price Low to High</option>
              <option>Price High to Low</option>
              <option>Rating</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="space-y-6 rounded-[28px] border border-slate-200 bg-white/80 p-6 shadow-sm">
          <div className="flex items-center gap-2 text-slate-900">
            <SlidersHorizontal className="h-5 w-5" />
            <h2 className="font-semibold">Filters</h2>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold text-slate-700">Category</p>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button key={category} onClick={() => setSelectedCategory(category)} className={`rounded-full px-3 py-2 text-sm ${selectedCategory === category ? 'bg-primary-600 text-white' : 'bg-slate-100 text-slate-700'}`}>
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold text-slate-700">Skill Level</p>
            <div className="flex flex-wrap gap-2">
              {['All', ...levels].map((level) => (
                <button key={level} onClick={() => setSelectedLevel(level)} className={`rounded-full px-3 py-2 text-sm ${selectedLevel === level ? 'bg-accent-500 text-white' : 'bg-slate-100 text-slate-700'}`}>
                  {level}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold text-slate-700">Price Range</p>
            <div className="space-y-2 text-sm text-slate-600">
              <label className="flex items-center gap-2"><input type="radio" name="price" checked={priceRange === 'all'} onChange={() => setPriceRange('all')} /> All prices</label>
              <label className="flex items-center gap-2"><input type="radio" name="price" checked={priceRange === 'under-60'} onChange={() => setPriceRange('under-60')} /> Under $60</label>
              <label className="flex items-center gap-2"><input type="radio" name="price" checked={priceRange === '60-90'} onChange={() => setPriceRange('60-90')} /> $60 - $90</label>
              <label className="flex items-center gap-2"><input type="radio" name="price" checked={priceRange === 'above-90'} onChange={() => setPriceRange('above-90')} /> Above $90</label>
            </div>
          </div>
        </aside>

        <div className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {filteredCourses.map((course) => (
              <Card key={course._id || course.id} className="overflow-hidden bg-white/80 p-0">
                <img src={course.thumbnail || course.image} alt={course.title} className="h-40 w-full object-cover" />
                <div className="space-y-4 p-6">
                  <div className="flex items-center justify-between">
                    <Badge variant="category">{course.category}</Badge>
                    <Badge variant="pending" className="capitalize">{course.level}</Badge>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{course.title}</h3>
                    <p className="mt-2 text-sm text-slate-500">${course.price}</p>
                  </div>
                  <div className="flex items-center justify-between text-sm text-slate-500">
                    <span>{course.reviews} reviews</span>
                    <span>★ {course.rating}</span>
                  </div>
                  <Link to={`/course/${course._id || course.id}`}><Button className="w-full">View Course</Button></Link>
                </div>
              </Card>
            ))}
          </div>
          {filteredCourses.length === 0 && <div className="rounded-[24px] border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">No courses match these filters. Try a different search or reset the price range.</div>}

          <div className="flex items-center justify-between rounded-[24px] border border-slate-200 bg-white/80 p-4">
            <div className="flex items-center gap-2 text-sm text-slate-500"><ArrowLeft className="h-4 w-4" /> Previous</div>
            <div className="flex items-center gap-2">
              <button className="rounded-full bg-primary-600 px-3 py-2 text-sm font-semibold text-white">1</button>
              <button className="rounded-full bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700">2</button>
              <button className="rounded-full bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700">3</button>
            </div>
            <div className="flex items-center gap-2 text-sm text-slate-500">Next <ArrowRight className="h-4 w-4" /></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseCatalog;
