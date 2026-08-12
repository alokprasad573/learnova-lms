import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, CheckCircle, ChevronRight } from 'lucide-react';
import { mockAssignments } from '../../data/assignments';
import { useToast } from '../../context/ToastContext';
import { StatusBadge } from '../../components/common/Badge';
import UserAvatar from '../../components/common/UserAvatar';
import { getStudents } from '../../data/users';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';

const InstructorAssignmentsPage = () => {
  const { success } = useToast();
  const [grading, setGrading] = useState(null);
  const [grade, setGrade] = useState('');
  const [feedback, setFeedback] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [assignments, setAssignments] = useState(
    mockAssignments.map(a => ({ ...a, submissions: a.submissions.map(s => ({ ...s, studentName: 'Alex Johnson', studentInitials: 'AJ' })) }))
  );

  const handleGrade = async () => {
    setIsSaving(true);
    await new Promise(r => setTimeout(r, 700));
    setAssignments(prev => prev.map(a => a.id === grading.assignmentId
      ? { ...a, status: 'graded', grade: parseInt(grade), feedback }
      : a));
    success(`Assignment graded: ${grade}/${grading.totalMarks}`);
    setGrading(null);
    setGrade('');
    setFeedback('');
    setIsSaving(false);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Assignment Management</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">Review and grade student submissions</p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total Assignments', value: assignments.length },
          { label: 'Pending Review', value: assignments.filter(a => a.status === 'submitted').length },
          { label: 'Graded', value: assignments.filter(a => a.status === 'graded').length },
        ].map(s => (
          <div key={s.label} className="card p-4 text-center">
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{s.value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {assignments.map(assignment => (
          <div key={assignment.id} className="card p-5">
            <div className="flex items-start gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3 flex-wrap">
                  <div>
                    <h3 className="font-semibold text-slate-800 dark:text-slate-100">{assignment.title}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">{assignment.courseName}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={assignment.status} />
                    {assignment.grade && <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{assignment.grade}/{assignment.totalMarks}</span>}
                  </div>
                </div>

                <div className="flex items-center gap-3 mt-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> Due: {assignment.dueDate}</span>
                  <span>{assignment.submissions?.length || 0} submissions</span>
                  <span>{assignment.totalMarks} marks</span>
                </div>

                {/* Submissions */}
                {assignment.submissions?.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-700">
                    {assignment.submissions.map(sub => (
                      <div key={sub.id} className="flex items-center gap-3">
                        <UserAvatar user={{ name: sub.studentName, initials: sub.studentInitials }} size="sm" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{sub.studentName}</p>
                          <p className="text-xs text-slate-400 dark:text-slate-500">{sub.fileName} · {new Date(sub.submittedAt).toLocaleDateString()}</p>
                        </div>
                        {assignment.status === 'submitted' && (
                          <Button size="sm" onClick={() => setGrading({ ...sub, assignmentId: assignment.id, totalMarks: assignment.totalMarks })}>
                            Grade
                          </Button>
                        )}
                        {assignment.status === 'graded' && (
                          <span className="flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                            <CheckCircle className="w-3.5 h-3.5" /> Graded
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Grade modal */}
      <Modal
        isOpen={!!grading}
        onClose={() => setGrading(null)}
        title="Grade Submission"
        footer={
          <>
            <Button variant="secondary" onClick={() => setGrading(null)}>Cancel</Button>
            <Button onClick={handleGrade} isLoading={isSaving} disabled={!grade}>Submit Grade</Button>
          </>
        }
      >
        {grading && (
          <div className="space-y-4">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{grading.studentName}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{grading.fileName}</p>
            </div>
            <div>
              <label className="label">Grade (out of {grading.totalMarks})</label>
              <input type="number" min="0" max={grading.totalMarks} className="input" value={grade}
                onChange={e => setGrade(e.target.value)} placeholder={`0 - ${grading.totalMarks}`} />
            </div>
            <div>
              <label className="label">Feedback (optional)</label>
              <textarea className="input resize-none" rows={4} value={feedback}
                onChange={e => setFeedback(e.target.value)} placeholder="Write constructive feedback for the student..." />
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default InstructorAssignmentsPage;
