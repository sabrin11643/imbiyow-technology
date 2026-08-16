import { Edit3, Eye, Trash2, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';

const courses = [
  { id: 'course-1', title: 'Full-Stack Web Development', price: 89, level: 'Intermediate', published: true, thumbnail: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=900&q=80' },
  { id: 'course-2', title: 'Cyber Security Foundation', price: 99, level: 'Advanced', published: false, thumbnail: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=900&q=80' },
];

function CourseManager() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Course Manager</h2>
          <p className="mt-1 text-sm text-slate-500">View, edit, and organize published or draft courses.</p>
        </div>
        <Link to="/admin/courses/new">
          <Button>Create new course</Button>
        </Link>
      </div>

      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <p className="text-sm font-semibold text-slate-900">Publishing overview</p>
            <p className="text-sm text-slate-500">Manage course visibility, cover assets, and learner access.</p>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-primary-50 px-3 py-2 text-sm font-semibold text-primary-700">
            <Sparkles className="h-4 w-4" /> Professional course catalog
          </div>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm text-slate-700">
            <thead className="border-b border-slate-200 text-slate-500">
              <tr>
                <th className="px-4 py-3">Course</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Level</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {courses.map((course) => (
                <tr key={course.id} className="bg-white">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <img src={course.thumbnail} alt={course.title} className="h-14 w-20 rounded-2xl object-cover" />
                      <div>
                        <p className="font-semibold text-slate-900">{course.title}</p>
                        <p className="text-xs text-slate-500">{course.published ? 'Published' : 'Draft'}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">${course.price}</td>
                  <td className="px-4 py-4">{course.level}</td>
                  <td className="px-4 py-4">
                    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${course.published ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-700'}`}>
                      {course.published ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-wrap gap-2">
                      <Link to={`/admin/courses/edit/${course.id}`}>
                        <Button variant="outline" size="sm"><Edit3 className="h-4 w-4" /></Button>
                      </Link>
                      <Button variant="outline" size="sm"><Eye className="h-4 w-4" /></Button>
                      <Button variant="danger" size="sm"><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

export default CourseManager;
