import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft, Calendar, Upload, FileText, CheckCircle, Star, Download, X, AlertCircle,
} from 'lucide-react';
import { getAssignmentById } from '../../data/assignments';
import { assignmentService } from '../../services/api';
import { LoadingState } from '../../components/common/EmptyState';
import { StatusBadge } from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { useToast } from '../../context/ToastContext';
import { ConfirmModal } from '../../components/common/Modal';
import clsx from 'clsx';

const AssignmentDetailPage = () => {
  const { id } = useParams();
  const { success } = useToast();
  const [assignment, setAssignment] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [files, setFiles] = useState([]);
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setAssignment(getAssignmentById(id));
      setIsLoading(false);
    }, 400);
  }, [id]);

  const handleFileSelect = (fileList) => {
    const newFiles = Array.from(fileList).map(f => ({ name: f.name, size: f.size, type: f.type }));
    setFiles(prev => [...prev, ...newFiles]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleFileSelect(e.dataTransfer.files);
  };

  const handleSubmit = async () => {
    setShowConfirm(false);
    setIsSubmitting(true);
    await assignmentService.submit(id, { files, notes });
    setAssignment(prev => ({
      ...prev,
      status: 'submitted',
      submissionStatus: 'submitted',
      submittedAt: new Date().toISOString(),
      submissions: [...(prev.submissions || []), {
        id: `sub_${Date.now()}`,
        fileName: files[0]?.name || 'submission.pdf',
        fileSize: '0 MB',
        submittedAt: new Date().toISOString(),
        notes,
      }],
    }));
    success('Assignment submitted successfully! ✅');
    setIsSubmitting(false);
  };

  if (isLoading) return <LoadingState message="Loading assignment..." />;
  if (!assignment) return (
    <div className="p-6 text-center">
      <p className="text-slate-500">Assignment not found.</p>
      <Link to="/assignments" className="mt-3 btn-primary btn inline-flex">Back to Assignments</Link>
    </div>
  );

  const isGraded = assignment.status === 'graded';
  const isSubmitted = assignment.status === 'submitted';
  const isPending = assignment.status === 'pending';

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <Link to="/assignments" className="inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 hover:text-primary-600 mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> All Assignments
      </Link>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Main content */}
        <div className="flex-1 space-y-5">
          {/* Header */}
          <div className="card p-6">
            <div className="flex items-start justify-between gap-3 flex-wrap mb-4">
              <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{assignment.title}</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1">{assignment.courseName}</p>
              </div>
              <StatusBadge status={assignment.status} />
            </div>
            <p className="text-slate-600 dark:text-slate-400 text-sm">{assignment.description}</p>

            {/* Grade */}
            {isGraded && (
              <div className="mt-4 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800">
                <div className="flex items-center gap-2 mb-2">
                  <Star className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  <span className="font-bold text-emerald-700 dark:text-emerald-400 text-lg">
                    Grade: {assignment.grade}/{assignment.totalMarks}
                  </span>
                  <span className="text-sm text-emerald-600 dark:text-emerald-400">
                    ({Math.round((assignment.grade / assignment.totalMarks) * 100)}%)
                  </span>
                </div>
                {assignment.feedback && (
                  <div>
                    <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mb-1">Instructor Feedback:</p>
                    <p className="text-sm text-emerald-700 dark:text-emerald-300">{assignment.feedback}</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Instructions */}
          <div className="card p-6">
            <h2 className="section-title mb-4">Instructions</h2>
            <div className="prose prose-sm dark:prose-invert max-w-none">
              <pre className="whitespace-pre-wrap text-sm text-slate-600 dark:text-slate-400 font-sans leading-relaxed">
                {assignment.instructions}
              </pre>
            </div>
          </div>

          {/* Resources */}
          {assignment.resources?.length > 0 && (
            <div className="card p-6">
              <h2 className="section-title mb-4">Resources</h2>
              <div className="space-y-2.5">
                {assignment.resources.map((res, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                    <div className="w-9 h-9 rounded-lg bg-primary-50 dark:bg-primary-900/20 flex items-center justify-center">
                      <FileText className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{res.name}</p>
                      <p className="text-xs text-slate-400 dark:text-slate-500 uppercase">{res.type}</p>
                    </div>
                    <button className="opacity-0 group-hover:opacity-100 transition-opacity text-primary-600 dark:text-primary-400">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Submission history */}
          {assignment.submissions?.length > 0 && (
            <div className="card p-6">
              <h2 className="section-title mb-4">Submission History</h2>
              {assignment.submissions.map((sub) => (
                <div key={sub.id} className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                  <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{sub.fileName}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Submitted {new Date(sub.submittedAt).toLocaleString()} · {sub.fileSize}
                    </p>
                    {sub.notes && <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 italic">"{sub.notes}"</p>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="lg:w-72 shrink-0 space-y-4">
          {/* Info card */}
          <div className="card p-5">
            <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-4">Assignment Details</h3>
            <div className="space-y-3">
              {[
                { label: 'Due Date', value: assignment.dueDate, icon: Calendar },
                { label: 'Total Marks', value: `${assignment.totalMarks} marks`, icon: Star },
              ].map(({ label, value, icon: Icon }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4 text-slate-400 shrink-0" />
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{label}</p>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Submission */}
          {isPending && (
            <div className="card p-5">
              <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-4">Submit Assignment</h3>

              {/* Drop zone */}
              <div
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={clsx(
                  'border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-all mb-3',
                  isDragging
                    ? 'border-primary-400 bg-primary-50 dark:bg-primary-900/20'
                    : 'border-slate-300 dark:border-slate-600 hover:border-primary-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                )}
              >
                <Upload className="w-6 h-6 text-slate-400 mx-auto mb-2" />
                <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">Drop files here</p>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">or click to browse</p>
                <input
                  type="file"
                  multiple
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  onChange={(e) => handleFileSelect(e.target.files)}
                />
              </div>

              {/* File list */}
              {files.length > 0 && (
                <div className="space-y-1.5 mb-3">
                  {files.map((f, i) => (
                    <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                      <FileText className="w-3.5 h-3.5 text-primary-500 shrink-0" />
                      <span className="text-xs text-slate-600 dark:text-slate-300 flex-1 truncate">{f.name}</span>
                      <button onClick={() => setFiles(prev => prev.filter((_, j) => j !== i))} className="text-slate-400 hover:text-red-500 transition-colors">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Submission notes (optional)..."
                rows={3}
                className="input text-sm resize-none mb-3"
              />

              <div className="flex items-start gap-2 mb-3 p-2.5 rounded-lg bg-amber-50 dark:bg-amber-900/20">
                <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                <p className="text-xs text-amber-700 dark:text-amber-400">Once submitted, you cannot edit your submission.</p>
              </div>

              <Button
                fullWidth
                onClick={() => setShowConfirm(true)}
                disabled={files.length === 0}
                isLoading={isSubmitting}
                leftIcon={Upload}
              >
                Submit Assignment
              </Button>
            </div>
          )}

          {isSubmitted && (
            <div className="card p-5 border-primary-200 dark:border-primary-800">
              <div className="flex items-center gap-2 text-primary-700 dark:text-primary-400 mb-2">
                <CheckCircle className="w-5 h-5" />
                <span className="font-semibold text-sm">Submitted</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Your assignment has been submitted and is awaiting review.</p>
            </div>
          )}
        </div>
      </div>

      <ConfirmModal
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={handleSubmit}
        title="Submit Assignment?"
        message="Once submitted, you cannot make changes to your submission. Are you sure you're ready?"
        confirmText="Submit Now"
        cancelText="Review Again"
      />
    </div>
  );
};

export default AssignmentDetailPage;
