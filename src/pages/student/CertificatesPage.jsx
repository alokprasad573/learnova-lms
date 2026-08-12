import { useState } from 'react';
import { Award, Download, Share2, Calendar, Hash, BookOpen, ExternalLink } from 'lucide-react';
import { mockCertificates } from '../../data/dashboard';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import clsx from 'clsx';

const CertificatesPage = () => {
  const { user } = useAuth();
  const { success, info } = useToast();
  const [previewing, setPreviewing] = useState(null);
  const certs = mockCertificates;

  const handleDownload = (cert) => {
    success(`Downloading "${cert.courseName}" certificate...`);
  };

  const handleShare = (cert) => {
    info('Certificate share link copied to clipboard!');
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">My Certificates</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
          Your earned certificates of completion. {certs.length} certificate{certs.length !== 1 ? 's' : ''} earned.
        </p>
      </div>

      {certs.length === 0 ? (
        <div className="card p-12 text-center">
          <Award className="w-16 h-16 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
          <h3 className="font-semibold text-slate-700 dark:text-slate-200 mb-2">No certificates yet</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
            Complete a course to earn your first certificate. Keep learning!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certs.map((cert) => (
            <div key={cert.id} className="card overflow-hidden group">
              {/* Certificate preview */}
              <div
                className={clsx('relative h-52 flex flex-col items-center justify-center cursor-pointer bg-gradient-to-br', cert.color)}
                onClick={() => setPreviewing(cert)}
              >
                {/* Decorative elements */}
                <div className="absolute top-3 left-3 right-3 bottom-3 border border-white/20 rounded-xl" />
                <div className="absolute top-5 left-5 right-5 bottom-5 border border-white/10 rounded-lg" />

                {/* Content */}
                <div className="relative z-10 text-center px-6">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-3">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-white/80 text-xs uppercase tracking-widest font-medium mb-1">Certificate of Completion</p>
                  <p className="text-white font-bold text-base leading-tight">{cert.courseName}</p>
                  <p className="text-white/70 text-xs mt-2">{user?.name}</p>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-white text-sm font-medium flex items-center gap-1.5 bg-black/30 px-3 py-1.5 rounded-lg">
                    <ExternalLink className="w-4 h-4" /> Preview
                  </span>
                </div>
              </div>

              {/* Details */}
              <div className="p-4">
                <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-3">{cert.courseName}</h3>
                <div className="space-y-1.5 mb-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <BookOpen className="w-3.5 h-3.5 shrink-0" />
                    <span>Instructor: {cert.instructorName}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <Calendar className="w-3.5 h-3.5 shrink-0" />
                    <span>Completed: {cert.completedDate}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <Hash className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">ID: {cert.certificateId}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleDownload(cert)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-primary-600 text-white text-xs font-medium hover:bg-primary-700 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" /> Download
                  </button>
                  <button
                    onClick={() => handleShare(cert)}
                    className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    <Share2 className="w-3.5 h-3.5" /> Share
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Full-screen preview modal */}
      {previewing && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-6" onClick={() => setPreviewing(null)}>
          <div
            className="relative w-full max-w-2xl bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Certificate design */}
            <div className={clsx('h-72 flex flex-col items-center justify-center bg-gradient-to-br relative', previewing.color)}>
              <div className="absolute top-5 left-5 right-5 bottom-5 border-2 border-white/30 rounded-xl" />
              <div className="absolute top-8 left-8 right-8 bottom-8 border border-white/15 rounded-lg" />
              <div className="relative z-10 text-center px-8">
                <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <p className="text-white/80 text-sm uppercase tracking-widest font-medium mb-2">Certificate of Completion</p>
                <p className="text-white/70 text-sm mb-1">This is to certify that</p>
                <p className="text-white text-2xl font-bold mb-1">{user?.name}</p>
                <p className="text-white/70 text-sm mb-3">has successfully completed</p>
                <p className="text-white text-xl font-bold">{previewing.courseName}</p>
              </div>
            </div>
            <div className="p-6 flex items-center justify-between bg-white">
              <div>
                <p className="text-xs text-slate-500">Certificate ID: {previewing.certificateId}</p>
                <p className="text-xs text-slate-500 mt-0.5">Completed: {previewing.completedDate}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleDownload(previewing)}
                  className="flex items-center gap-1.5 px-4 py-2 bg-primary-600 text-white text-sm rounded-xl hover:bg-primary-700 transition-colors"
                >
                  <Download className="w-4 h-4" /> Download PDF
                </button>
                <button onClick={() => setPreviewing(null)} className="px-4 py-2 border border-slate-200 dark:border-slate-700 text-slate-600 text-sm rounded-xl hover:bg-slate-50 transition-colors">
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CertificatesPage;
