import { useState } from 'react';
import { Search, Mail, Clock, TrendingUp } from 'lucide-react';
import { getStudents } from '../../data/users';
import { mockCourses } from '../../data/courses';
import { StatusBadge } from '../../components/common/Badge';
import UserAvatar from '../../components/common/UserAvatar';
import ProgressBar from '../../components/common/ProgressBar';
import SearchBar from '../../components/common/SearchBar';
import EmptyState from '../../components/common/EmptyState';

const InstructorStudentsPage = () => {
  const [search, setSearch] = useState('');
  const students = getStudents();

  const enriched = students.map(s => ({
    ...s,
    enrolledCourseTitles: (s.enrolledCourses || []).map(cid => mockCourses.find(c => c.id === cid)?.title).filter(Boolean),
    progress: Math.floor(Math.random() * 100),
  }));

  const filtered = enriched.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">My Students</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">{students.length} students enrolled in your courses</p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total Students', value: students.length },
          { label: 'Active Today', value: 34 },
          { label: 'Avg. Progress', value: '58%' },
        ].map(s => (
          <div key={s.label} className="card p-4 text-center">
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{s.value}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">{s.label}</p>
          </div>
        ))}
      </div>

      <SearchBar value={search} onChange={setSearch} placeholder="Search students..." className="mb-5" />

      {filtered.length === 0 ? (
        <EmptyState title="No students found" description="Try adjusting your search." />
      ) : (
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="table-header">
                  <th className="text-left px-4 py-3">Student</th>
                  <th className="text-left px-4 py-3">Course(s)</th>
                  <th className="text-left px-4 py-3">Progress</th>
                  <th className="text-left px-4 py-3">Status</th>
                  <th className="text-left px-4 py-3">Last Active</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(student => (
                  <tr key={student.id} className="table-row">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <UserAvatar user={student} size="sm" />
                        <div>
                          <p className="font-medium text-slate-800 dark:text-slate-200">{student.name}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                            <Mail className="w-3 h-3" /> {student.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="space-y-0.5">
                        {student.enrolledCourseTitles.slice(0, 2).map(t => (
                          <p key={t} className="text-xs text-slate-600 dark:text-slate-400 truncate max-w-[160px]">{t}</p>
                        ))}
                        {student.enrolledCourseTitles.length > 2 && (
                          <p className="text-xs text-slate-400 dark:text-slate-500">+{student.enrolledCourseTitles.length - 2} more</p>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="w-24">
                        <ProgressBar value={student.progress} showLabel size="xs" />
                      </div>
                    </td>
                    <td className="px-4 py-3"><StatusBadge status={student.status} /></td>
                    <td className="px-4 py-3">
                      <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                        <Clock className="w-3.5 h-3.5" /> {student.lastActive}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default InstructorStudentsPage;
