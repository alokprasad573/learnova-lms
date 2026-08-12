import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Check, ArrowRight, ArrowLeft, BookOpen, Info, Layout, FileText, Settings, Upload,
  Plus, Trash2, GripVertical, AlertCircle,
} from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import Button from '../../components/common/Button';
import { categories } from '../../data/courses';
import clsx from 'clsx';

const STEPS = [
  { id: 1, label: 'Basic Info', icon: Info },
  { id: 2, label: 'Details', icon: BookOpen },
  { id: 3, label: 'Curriculum', icon: Layout },
  { id: 4, label: 'Resources', icon: FileText },
  { id: 5, label: 'Pricing', icon: Settings },
  { id: 6, label: 'Publish', icon: Check },
];

const CreateCoursePage = () => {
  const navigate = useNavigate();
  const { success } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSaving, setIsSaving] = useState(false);
  const [form, setForm] = useState({
    title: '', description: '', category: '', difficulty: 'Beginner', thumbnail: null,
    duration: '', level: '', language: 'English', objectives: ['', '', ''],
    prerequisites: ['', ''],
    modules: [{ id: 'm1', title: 'Introduction', lessons: [{ id: 'l1', title: 'Welcome', type: 'video', duration: '' }] }],
    isFree: true, price: '',
  });
  const [errors, setErrors] = useState({});

  const update = (key, value) => setForm(p => ({ ...p, [key]: value }));

  const validateStep = (step) => {
    const errs = {};
    if (step === 1) {
      if (!form.title.trim()) errs.title = 'Course title is required';
      if (!form.description.trim()) errs.description = 'Description is required';
      if (!form.category) errs.category = 'Please select a category';
    }
    if (step === 5) {
      if (!form.isFree && !form.price) errs.price = 'Please enter a price';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (!validateStep(currentStep)) return;
    setCurrentStep(p => Math.min(STEPS.length, p + 1));
  };

  const handleBack = () => setCurrentStep(p => Math.max(1, p - 1));

  const handlePublish = async () => {
    setIsSaving(true);
    await new Promise(r => setTimeout(r, 1200));
    success('Course published successfully! 🎉');
    navigate('/instructor/courses');
  };

  const addObjective = () => update('objectives', [...form.objectives, '']);
  const removeObjective = (i) => update('objectives', form.objectives.filter((_, j) => j !== i));
  const updateObjective = (i, v) => update('objectives', form.objectives.map((o, j) => j === i ? v : o));

  const addModule = () => update('modules', [...form.modules, {
    id: `m${Date.now()}`, title: '', lessons: [{ id: `l${Date.now()}`, title: '', type: 'video', duration: '' }]
  }]);
  const removeModule = (mid) => update('modules', form.modules.filter(m => m.id !== mid));
  const updateModule = (mid, key, val) => update('modules', form.modules.map(m => m.id === mid ? { ...m, [key]: val } : m));
  const addLesson = (mid) => update('modules', form.modules.map(m => m.id === mid
    ? { ...m, lessons: [...m.lessons, { id: `l${Date.now()}`, title: '', type: 'video', duration: '' }] }
    : m));
  const removeLesson = (mid, lid) => update('modules', form.modules.map(m => m.id === mid
    ? { ...m, lessons: m.lessons.filter(l => l.id !== lid) }
    : m));
  const updateLesson = (mid, lid, key, val) => update('modules', form.modules.map(m => m.id === mid
    ? { ...m, lessons: m.lessons.map(l => l.id === lid ? { ...l, [key]: val } : l) }
    : m));

  const field = (id, label, error, children) => (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-red-600 dark:text-red-400">{error}</p>}
    </div>
  );

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Create New Course</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">Complete all steps to publish your course</p>
      </div>

      {/* Step indicator */}
      <div className="flex items-center mb-8 overflow-x-auto scrollbar-hide pb-2">
        {STEPS.map((step, i) => {
          const isDone = step.id < currentStep;
          const isCurrent = step.id === currentStep;
          return (
            <div key={step.id} className="flex items-center shrink-0">
              <div
                className={clsx(
                  'flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all',
                  isCurrent ? 'bg-primary-600 text-white' :
                  isDone ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' :
                  'text-slate-400 dark:text-slate-500'
                )}
              >
                <div className={clsx(
                  'w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0',
                  isCurrent ? 'bg-white/20' : isDone ? 'bg-emerald-100 dark:bg-emerald-900/40' : 'bg-slate-100 dark:bg-slate-800'
                )}>
                  {isDone ? <Check className="w-3 h-3" /> : step.id}
                </div>
                <span className="hidden sm:block">{step.label}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={clsx('w-6 h-0.5 mx-1 rounded', isDone ? 'bg-emerald-400 dark:bg-emerald-700' : 'bg-slate-200 dark:bg-slate-700')} />
              )}
            </div>
          );
        })}
      </div>

      {/* Step content */}
      <div className="card p-6 mb-6 animate-fade-in">
        {/* Step 1: Basic Info */}
        {currentStep === 1 && (
          <div className="space-y-5">
            <h2 className="section-title">Basic Information</h2>
            {field('title', 'Course Title *', errors.title, (
              <input id="title" className={clsx('input', errors.title && 'input-error')} value={form.title}
                onChange={e => update('title', e.target.value)} placeholder="e.g., Complete React Developer in 2024" />
            ))}
            {field('desc', 'Course Description *', errors.description, (
              <textarea id="desc" className={clsx('input resize-none', errors.description && 'input-error')} rows={5}
                value={form.description} onChange={e => update('description', e.target.value)}
                placeholder="Describe what students will learn, the course structure, and who it's for..." />
            ))}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {field('category', 'Category *', errors.category, (
                <select id="category" className={clsx('input', errors.category && 'input-error')} value={form.category}
                  onChange={e => update('category', e.target.value)}>
                  <option value="">Select a category</option>
                  {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
              ))}
              {field('difficulty', 'Difficulty Level', null, (
                <select id="difficulty" className="input" value={form.difficulty} onChange={e => update('difficulty', e.target.value)}>
                  {['Beginner', 'Intermediate', 'Advanced'].map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              ))}
            </div>
            {/* Thumbnail */}
            <div>
              <label className="label">Course Thumbnail</label>
              <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-xl p-8 text-center hover:border-primary-400 transition-colors cursor-pointer">
                <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">Upload thumbnail image</p>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">PNG, JPG up to 10MB · Recommended: 1280×720px</p>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Details */}
        {currentStep === 2 && (
          <div className="space-y-5">
            <h2 className="section-title">Course Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {field('duration', 'Total Duration', null, (
                <input id="duration" className="input" value={form.duration} onChange={e => update('duration', e.target.value)} placeholder="e.g., 20 hours" />
              ))}
              {field('level', 'Course Level', null, (
                <input id="level" className="input" value={form.level} onChange={e => update('level', e.target.value)} placeholder="e.g., All Levels" />
              ))}
              {field('language', 'Language', null, (
                <select id="language" className="input" value={form.language} onChange={e => update('language', e.target.value)}>
                  {['English', 'Spanish', 'French', 'German', 'Hindi'].map(l => <option key={l} value={l}>{l}</option>)}
                </select>
              ))}
            </div>

            {/* Learning Objectives */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="label mb-0">What students will learn</label>
                <button onClick={addObjective} className="text-xs text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1 font-medium">
                  <Plus className="w-3.5 h-3.5" /> Add objective
                </button>
              </div>
              <div className="space-y-2">
                {form.objectives.map((obj, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-xs text-emerald-700 dark:text-emerald-400 shrink-0">{i + 1}</span>
                    <input className="input flex-1" value={obj} onChange={e => updateObjective(i, e.target.value)} placeholder={`Learning objective ${i + 1}`} />
                    {form.objectives.length > 1 && (
                      <button onClick={() => removeObjective(i)} className="text-slate-400 hover:text-red-500 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Prerequisites */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="label mb-0">Prerequisites</label>
                <button onClick={() => update('prerequisites', [...form.prerequisites, ''])}
                  className="text-xs text-primary-600 dark:text-primary-400 hover:underline flex items-center gap-1 font-medium">
                  <Plus className="w-3.5 h-3.5" /> Add prerequisite
                </button>
              </div>
              <div className="space-y-2">
                {form.prerequisites.map((p, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="text-slate-300 dark:text-slate-600">•</span>
                    <input className="input flex-1" value={p} onChange={e => update('prerequisites', form.prerequisites.map((pr, j) => j === i ? e.target.value : pr))}
                      placeholder={`Prerequisite ${i + 1}`} />
                    <button onClick={() => update('prerequisites', form.prerequisites.filter((_, j) => j !== i))}
                      className="text-slate-400 hover:text-red-500 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Curriculum */}
        {currentStep === 3 && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="section-title">Curriculum Builder</h2>
              <Button variant="outline" size="sm" leftIcon={Plus} onClick={addModule}>Add Module</Button>
            </div>
            <div className="flex items-start gap-2 p-3.5 rounded-xl bg-primary-50 dark:bg-primary-900/20 border border-primary-100 dark:border-primary-800">
              <AlertCircle className="w-4 h-4 text-primary-600 dark:text-primary-400 shrink-0 mt-0.5" />
              <p className="text-sm text-primary-700 dark:text-primary-300">
                Organize your course into modules and add lessons with their type and duration.
              </p>
            </div>
            <div className="space-y-4">
              {form.modules.map((module, mi) => (
                <div key={module.id} className="border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
                  <div className="flex items-center gap-3 px-4 py-3 bg-slate-50 dark:bg-slate-800/50">
                    <GripVertical className="w-4 h-4 text-slate-400 cursor-grab" />
                    <input
                      className="flex-1 text-sm font-semibold bg-transparent border-none outline-none text-slate-800 dark:text-slate-100 placeholder:text-slate-400"
                      value={module.title}
                      onChange={e => updateModule(module.id, 'title', e.target.value)}
                      placeholder={`Module ${mi + 1}: Title`}
                    />
                    <button onClick={() => removeModule(module.id)} disabled={form.modules.length === 1}
                      className="text-slate-400 hover:text-red-500 disabled:opacity-30 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="p-3 space-y-2">
                    {module.lessons.map((lesson, li) => (
                      <div key={lesson.id} className="flex items-center gap-2">
                        <GripVertical className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600 cursor-grab shrink-0" />
                        <input
                          className="flex-1 input text-sm py-2"
                          value={lesson.title}
                          onChange={e => updateLesson(module.id, lesson.id, 'title', e.target.value)}
                          placeholder={`Lesson ${li + 1}: Title`}
                        />
                        <select
                          className="input w-24 text-xs py-2"
                          value={lesson.type}
                          onChange={e => updateLesson(module.id, lesson.id, 'type', e.target.value)}
                        >
                          <option value="video">Video</option>
                          <option value="quiz">Quiz</option>
                          <option value="assignment">Assignment</option>
                          <option value="reading">Reading</option>
                        </select>
                        <input
                          className="input w-20 text-xs py-2"
                          value={lesson.duration}
                          onChange={e => updateLesson(module.id, lesson.id, 'duration', e.target.value)}
                          placeholder="e.g., 10:00"
                        />
                        <button onClick={() => removeLesson(module.id, lesson.id)} disabled={module.lessons.length === 1}
                          className="text-slate-300 dark:text-slate-600 hover:text-red-500 disabled:opacity-30 transition-colors shrink-0">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                    <button onClick={() => addLesson(module.id)}
                      className="flex items-center gap-1.5 text-xs text-primary-600 dark:text-primary-400 hover:underline font-medium mt-1">
                      <Plus className="w-3.5 h-3.5" /> Add Lesson
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Resources */}
        {currentStep === 4 && (
          <div className="space-y-5">
            <h2 className="section-title">Course Resources</h2>
            <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-xl p-10 text-center">
              <Upload className="w-10 h-10 text-slate-400 mx-auto mb-3" />
              <p className="font-medium text-slate-700 dark:text-slate-200 mb-1">Upload course resources</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">PDF, ZIP, PPTX up to 500MB each</p>
              <button className="mt-4 px-4 py-2 bg-primary-600 text-white text-sm rounded-xl hover:bg-primary-700 transition-colors">
                Choose Files
              </button>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200 mb-2">What to include:</p>
              <ul className="text-sm text-slate-500 dark:text-slate-400 space-y-1">
                {['Slide decks for each module', 'Exercise files and starter code', 'Reference cheat sheets', 'Reading materials'].map(i => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-400 shrink-0" />{i}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Step 5: Pricing */}
        {currentStep === 5 && (
          <div className="space-y-5">
            <h2 className="section-title">Pricing</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { value: true, label: 'Free', desc: 'Maximize reach and impact', icon: '🆓' },
                { value: false, label: 'Paid', desc: 'Earn revenue from your expertise', icon: '💰' },
              ].map(opt => (
                <button key={String(opt.value)} onClick={() => update('isFree', opt.value)}
                  className={clsx(
                    'flex flex-col items-start p-5 rounded-xl border-2 text-left transition-all',
                    form.isFree === opt.value
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-slate-300'
                  )}>
                  <span className="text-2xl mb-2">{opt.icon}</span>
                  <span className={clsx('font-bold text-base', form.isFree === opt.value ? 'text-primary-700 dark:text-primary-300' : 'text-slate-800 dark:text-slate-100')}>{opt.label}</span>
                  <span className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{opt.desc}</span>
                </button>
              ))}
            </div>
            {!form.isFree && (
              <div className="animate-slide-up">
                <label className="label">Course Price (USD)</label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 dark:text-slate-400 font-medium">$</span>
                  <input className={clsx('input pl-8', errors.price && 'input-error')} type="number" min="0" step="0.01"
                    value={form.price} onChange={e => update('price', e.target.value)} placeholder="49.99" />
                </div>
                {errors.price && <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.price}</p>}
              </div>
            )}
          </div>
        )}

        {/* Step 6: Publish */}
        {currentStep === 6 && (
          <div className="text-center py-4">
            <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mx-auto mb-5">
              <Check className="w-10 h-10 text-emerald-600 dark:text-emerald-400" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Ready to Publish!</h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto text-sm">
              Your course <strong className="text-slate-700 dark:text-slate-200">"{form.title || 'Untitled Course'}"</strong> is ready to go live.
              Once published, students can enroll immediately.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-8 text-left max-w-lg mx-auto">
              {[
                { label: 'Category', value: form.category || 'Not set' },
                { label: 'Difficulty', value: form.difficulty },
                { label: 'Modules', value: form.modules.length },
                { label: 'Total Lessons', value: form.modules.reduce((a, m) => a + m.lessons.length, 0) },
                { label: 'Language', value: form.language },
                { label: 'Price', value: form.isFree ? 'Free' : `$${form.price || 0}` },
              ].map(({ label, value }) => (
                <div key={label} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                  <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 mt-0.5">{value}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button variant="secondary" leftIcon={ArrowLeft} onClick={handleBack} disabled={currentStep === 1}>
          Back
        </Button>
        {currentStep < STEPS.length ? (
          <Button rightIcon={ArrowRight} onClick={handleNext}>
            Continue
          </Button>
        ) : (
          <Button size="lg" onClick={handlePublish} isLoading={isSaving}>
            🚀 Publish Course
          </Button>
        )}
      </div>
    </div>
  );
};

export default CreateCoursePage;
