import { useEffect, useMemo, useState } from 'react';
import { ImagePlus, PlayCircle, Plus, Trash2 } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import Badge from '../../components/common/Badge';
import { createCourse, createLesson, createSection, getCourse, updateCourse } from '../../lib/api';

const levels = ['Beginner', 'Intermediate', 'Advanced'];

const youtubeRegex = /^(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{11})(?:[&?#].*)?$/;

function CourseBuilder() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState({ title: '', description: '', category: '', price: '', level: 'Beginner', thumbnail: '', previewVideoUrl: '', isPublished: true, sections: [] });
  const [sectionName, setSectionName] = useState('');
  const [lessonTitle, setLessonTitle] = useState('');
  const [lessonVideoUrl, setLessonVideoUrl] = useState('');
  const [lessonDescription, setLessonDescription] = useState('');
  const [activeSectionIndex, setActiveSectionIndex] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!id) return;
    getCourse(id).then((data) => setCourse((current) => ({ ...current, ...data, level: data.level ? `${data.level[0].toUpperCase()}${data.level.slice(1)}` : 'Beginner' }))).catch(() => setMessage('Unable to load this course.'));
  }, [id]);

  const videoMatch = lessonVideoUrl.match(youtubeRegex);
  const videoId = useMemo(() => (videoMatch ? videoMatch[1] : null), [videoMatch]);

  const addSection = () => {
    if (!sectionName.trim()) return;
    setCourse((current) => ({ ...current, sections: [...current.sections, { name: sectionName, lessons: [] }] }));
    setSectionName('');
  };

  const addLesson = () => {
    if (activeSectionIndex === null || !lessonTitle.trim() || !videoId) return;
    setCourse((current) => {
      const sections = [...current.sections];
      sections[activeSectionIndex].lessons.push({ title: lessonTitle, videoUrl: lessonVideoUrl, description: lessonDescription });
      return { ...current, sections };
    });
    setLessonTitle('');
    setLessonVideoUrl('');
    setLessonDescription('');
  };

  const saveCourse = async (publish = course.isPublished) => {
    if (!course.title.trim() || !course.description.trim() || !course.category.trim() || course.price === '') {
      setMessage('Add a title, description, category, and price before saving.');
      return;
    }
    setSaving(true);
    setMessage('');
    try {
      const payload = { title: course.title, description: course.description, category: course.category, price: Number(course.price), level: course.level, thumbnail: course.thumbnail, isPublished: publish };
      const saved = id ? await updateCourse(id, payload) : await createCourse(payload);
      if (!id) {
        for (const [sectionIndex, section] of course.sections.entries()) {
          const savedSection = await createSection({ courseId: saved._id, title: section.name, order: sectionIndex });
          for (const [lessonIndex, lesson] of section.lessons.entries()) {
            await createLesson({ sectionId: savedSection._id, title: lesson.title, youtubeUrl: lesson.videoUrl, description: lesson.description, order: lessonIndex });
          }
        }
      }
      setMessage(id ? 'Course details updated.' : 'Course, sections, and lessons published successfully.');
      if (!id) navigate(`/admin/courses/edit/${saved._id}`);
    } catch (error) {
      setMessage(error.message || 'Could not save the course. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">{id ? 'Edit Course' : 'Create Course'}</h2>
          <p className="mt-1 text-sm text-slate-500">Admin-only course creation with live YouTube preview.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => navigate('/admin/courses')}>Back to list</Button>
          <Button variant="outline" loading={saving} onClick={() => saveCourse(false)}>Save draft</Button>
        </div>
      </div>

      <Card>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <Input label="Title" value={course.title} onChange={(event) => setCourse({ ...course, title: event.target.value })} />
            <Input label="Description" value={course.description} onChange={(event) => setCourse({ ...course, description: event.target.value })} textarea />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Category" value={course.category} onChange={(event) => setCourse({ ...course, category: event.target.value })} />
              <Input label="Price" value={course.price} onChange={(event) => setCourse({ ...course, price: event.target.value })} type="number" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium text-slate-700">Level</label>
              <select value={course.level} onChange={(event) => setCourse({ ...course, level: event.target.value })} className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200">
                {levels.map((level) => <option key={level} value={level}>{level}</option>)}
              </select>
            </div>
            <Input label="Thumbnail URL" value={course.thumbnail} onChange={(event) => setCourse({ ...course, thumbnail: event.target.value })} />
            <Input label="Preview video URL" value={course.previewVideoUrl} onChange={(event) => setCourse({ ...course, previewVideoUrl: event.target.value })} placeholder="YouTube or other preview URL" />
            <label className="flex items-center gap-3 text-sm font-medium text-slate-700">
              <input type="checkbox" checked={course.isPublished} onChange={(event) => setCourse({ ...course, isPublished: event.target.checked })} />
              Publish course for students
            </label>
              <Button className="mt-2" loading={saving} onClick={() => saveCourse(true)}>{id ? 'Update course' : 'Publish course'}</Button>
              {message && <p className="text-sm text-slate-600" role="status">{message}</p>}
          </div>

          <div className="space-y-4 rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-4">
              <div className="flex items-center gap-3">
                <ImagePlus className="h-5 w-5 text-primary-600" />
                <div>
                  <p className="text-sm font-semibold text-slate-900">Course cover image</p>
                  <p className="text-sm text-slate-500">Use a direct image URL or upload later from your media library.</p>
                </div>
              </div>
              {course.thumbnail ? <img src={course.thumbnail} alt="Course thumbnail preview" className="mt-4 h-36 w-full rounded-2xl object-cover" /> : <div className="mt-4 flex h-28 items-center justify-center rounded-2xl border border-dashed border-slate-300 text-sm text-slate-500">Add an image URL to preview the course cover</div>}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-slate-900">Add Section</p>
                <p className="text-sm text-slate-500">Organize your course content.</p>
              </div>
              <Button size="sm" onClick={addSection}>Add section</Button>
            </div>
            <div className="space-y-3">
              <Input label="Section name" value={sectionName} onChange={(event) => setSectionName(event.target.value)} />
              <div className="space-y-2 rounded-2xl bg-white p-4">
                <p className="text-sm font-semibold text-slate-900">Sections</p>
                {course.sections.length === 0 ? <p className="text-sm text-slate-500">No sections yet.</p> : course.sections.map((section, index) => (
                  <button key={index} type="button" onClick={() => setActiveSectionIndex(index)} className={`w-full rounded-2xl border p-3 text-left ${activeSectionIndex === index ? 'border-primary-500 bg-primary-50' : 'border-slate-200 bg-white'}`}>
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-900">{section.name}</span>
                      <span className="text-xs text-slate-500">{section.lessons.length} lessons</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Card>

      <Card title="Lesson builder" subtitle="Add lessons with YouTube video links">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <Input label="Lesson title" value={lessonTitle} onChange={(event) => setLessonTitle(event.target.value)} />
            <Input label="YouTube video URL" value={lessonVideoUrl} onChange={(event) => setLessonVideoUrl(event.target.value)} placeholder="https://youtube.com/watch?v=... or https://youtu.be/..." />
            {!videoId && lessonVideoUrl && <p className="text-sm text-red-600">Invalid YouTube URL. Use youtube.com/watch?v= or youtu.be/ format.</p>}
            <Input label="Lesson description" value={lessonDescription} onChange={(event) => setLessonDescription(event.target.value)} textarea />
            <Button onClick={addLesson}>Add lesson</Button>
          </div>
          <div className="space-y-4">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
              <div className="mb-4 flex items-center gap-3">
                <PlayCircle className="h-5 w-5 text-primary-600" />
                <div>
                  <h3 className="text-base font-semibold text-slate-900">Live preview</h3>
                  <p className="text-sm text-slate-500">Preview the selected YouTube lesson.</p>
                </div>
              </div>
              {videoId ? (
                <div className="aspect-video overflow-hidden rounded-3xl bg-black">
                  <iframe className="h-full w-full" src={`https://www.youtube.com/embed/${videoId}`} title="Lesson preview" allowFullScreen />
                </div>
              ) : (
                <div className="flex h-64 items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white text-sm text-slate-500">Paste a valid YouTube URL to preview the video.</div>
              )}
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-4">
              <h4 className="text-sm font-semibold text-slate-900">Latest lesson</h4>
              <p className="mt-2 text-sm text-slate-600">Select a section to add lessons and keep the course structure organized.</p>
            </div>
          </div>
        </div>
      </Card>

      <Card title="Current course structure">
        <div className="space-y-4">
          {course.sections.length === 0 ? (
            <p className="text-sm text-slate-500">No sections created yet.</p>
          ) : (
            course.sections.map((section) => (
              <div key={section.name} className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h4 className="font-semibold text-slate-900">{section.name}</h4>
                    <p className="text-sm text-slate-500">{section.lessons.length} lessons</p>
                  </div>
                  <Badge variant="category">Section</Badge>
                </div>
                <div className="mt-4 space-y-3">
                  {section.lessons.map((lesson) => (
                    <div key={lesson.title} className="rounded-2xl border border-slate-200 bg-white p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-semibold text-slate-900">{lesson.title}</p>
                          <p className="text-sm text-slate-500">{lesson.videoUrl}</p>
                        </div>
                        <Button variant="outline" size="sm"><Trash2 className="h-4 w-4" /></Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
}

export default CourseBuilder;
