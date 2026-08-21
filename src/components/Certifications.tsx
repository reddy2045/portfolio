import React, { useState, useEffect } from 'react';
import {
  Award,
  CheckCircle,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  FolderOpen,
  ChevronRight,
  FileText,
  Building,
  Calendar,
  X,
  BookOpen,
  Tag,
} from 'lucide-react';
import { certificationsData } from '../data/portfolioData';

// ---------- Certification Modal ----------
interface CertificationModalProps {
  cert: any | null;
  isOpen: boolean;
  onClose: () => void;
}

const CertificationModal: React.FC<CertificationModalProps> = ({ cert, isOpen, onClose }) => {
  const driveFolderUrl =
    'https://drive.google.com/drive/u/0/folders/1J1L2_yoYKE2pAfY9aSu3k-caQAPag9ejq';

  // Lock body scroll when modal opens
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // ESC key handler
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
    }
    return () => {
      document.removeEventListener('keydown', handleEsc);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !cert) return null;

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="relative bg-white rounded-2xl max-w-md w-full max-h-[90vh] flex flex-col shadow-2xl animate-in slide-in-from-bottom-4 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Fixed Header with Close Button */}
        <div className="sticky top-0 z-10 bg-white rounded-t-2xl">
          <button
            onClick={onClose}
            className="absolute top-3 right-3 z-20 p-1.5 rounded-full bg-white/90 hover:bg-slate-100 border border-slate-200 transition-all hover:scale-105"
            aria-label="Close modal"
          >
            <X className="w-4 h-4 text-slate-600" />
          </button>

          <div className="p-4 -mx-0 bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-slate-200/50 rounded-t-2xl">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-white shadow-sm border border-emerald-100 text-emerald-600">
                <Award className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0 pr-8">
                <h3 id="modal-title" className="text-lg font-bold text-slate-900 truncate">
                  {cert.title}
                </h3>
                <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                  <span className="text-[10px] font-mono font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    {cert.category}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {cert.issueDate}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {/* Issuer */}
          <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-200 mb-4">
            <Building className="w-4 h-4 text-cyan-500" />
            <span>
              Issuer: <strong className="text-slate-800">{cert.issuer}</strong>
            </span>
          </div>

          {/* Description */}
          {cert.description && (
            <div className="mb-4">
              <h4 className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-semibold mb-1.5 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-emerald-500" />
                Description
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-200">
                {cert.description}
              </p>
            </div>
          )}

          {/* Credential ID */}
          {cert.credentialId && (
            <div className="mb-4">
              <h4 className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-semibold mb-1.5">
                Credential ID
              </h4>
              <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/70 text-xs font-mono text-slate-700 break-all">
                {cert.credentialId}
              </div>
            </div>
          )}

          {/* Organization Details */}
          {cert.orgDetails && (
            <div className="mb-4">
              <h4 className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-semibold mb-1.5">
                Organization Details
              </h4>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
                {cert.orgDetails}
              </div>
            </div>
          )}

          {/* Skills */}
          <div className="mb-4">
            <h4 className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-semibold mb-1.5 flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-cyan-500" />
              Skills & Competencies
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {cert.skills.map((skill: string) => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-full text-[10px] font-mono font-medium bg-slate-100 text-slate-700 border border-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Fixed Footer with Actions */}
        <div className="sticky bottom-0 bg-white rounded-b-2xl p-4 pt-3 border-t border-slate-200 flex flex-wrap items-center gap-2">
          <a
            href={driveFolderUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium text-white bg-emerald-600 hover:bg-emerald-700 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View Certificate</span>
          </a>
          <button
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <span>Close</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// ---------- Main Component ----------
export const Certifications: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<any | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const driveFolderUrl =
    'https://drive.google.com/drive/u/0/folders/1J1L2_yoYKE2pAfY9aSu3k-caQAPag9ejq';

  const openModal = (cert: any) => {
    setSelectedCert(cert);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = 'unset';
    setTimeout(() => setSelectedCert(null), 300);
  };

  return (
    <>
      <section
        id="certifications"
        className="relative bg-white border-b border-slate-200 overflow-hidden"
        style={{ scrollMarginTop: '72px' }}
      >
        {/* Background Accent */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12 sm:py-16 md:py-20">
          {/* Header */}
          <div className="flex flex-col items-start mb-10">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200/50 text-emerald-800 text-[11px] font-mono font-semibold uppercase tracking-wider">
              <Award className="w-4 h-4 text-emerald-600" />
              <span>Credentials & Training</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight mt-4">
              Certifications & Verified Learning
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
              Structured coursework and domain certifications validating practical competence in data analytics, web development, SQL, and more. <strong>Click any card</strong> to view full details.
            </p>
            <div className="w-20 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full mt-5" />
          </div>

          {/* Google Drive Repository Callout */}
          <div className="mb-10 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-50/80 to-teal-50/80 border border-emerald-200/50 backdrop-blur-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all hover:shadow-md">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-white shadow-sm border border-emerald-100">
                <FolderOpen className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <span>Centralized Certificate Repository</span>
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-semibold bg-emerald-100 text-emerald-800 border border-emerald-200">
                    Live
                  </span>
                </h4>
                <p className="text-xs text-slate-600">
                  Access all verified credentials, internship certificates, and training records in one place.
                </p>
              </div>
            </div>
            <a
              href={driveFolderUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 hover:border-emerald-500 rounded-xl text-sm font-medium text-slate-700 hover:text-emerald-700 transition-all shadow-sm hover:shadow-md shrink-0 group"
            >
              <span>Browse All Certificates</span>
              <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>

          {/* Certifications Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {certificationsData.map((cert) => (
              <div
                key={cert.id}
                onClick={() => openModal(cert)}
                className="group bg-white/90 backdrop-blur-sm border border-slate-200/80 hover:border-emerald-300/80 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-white rounded-2xl overflow-hidden flex flex-col h-full cursor-pointer"
              >
                <div className="p-3 sm:p-4 flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <span className="text-[8px] sm:text-[9px] font-mono font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-1.5 sm:px-2 py-0.5 rounded-full truncate max-w-[60px] sm:max-w-full">
                      {cert.category}
                    </span>
                    <span className="text-[8px] sm:text-[9px] font-mono text-slate-500 flex items-center gap-0.5 sm:gap-1 shrink-0">
                      <Calendar className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-600" />
                      {cert.issueDate}
                    </span>
                  </div>

                  <h3 className="text-[11px] sm:text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors mb-0.5 leading-tight line-clamp-2">
                    {cert.title}
                  </h3>

                  <div className="text-[8px] sm:text-[10px] text-slate-500 font-mono mb-1.5 sm:mb-2 flex items-center gap-0.5 sm:gap-1">
                    <Building className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-cyan-600 shrink-0" />
                    <span className="truncate">
                      <strong className="text-slate-800">{cert.issuer}</strong>
                    </span>
                  </div>

                  {cert.description && (
                    <div className="p-1.5 sm:p-2 rounded-lg bg-slate-50/80 border border-slate-200 text-[8px] sm:text-[10px] text-slate-700 leading-relaxed mb-1.5 sm:mb-2 line-clamp-2 sm:line-clamp-3">
                      <FileText className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-600 inline-block mr-0.5 sm:mr-1 align-text-bottom" />
                      {cert.description}
                    </div>
                  )}

                  {cert.credentialId && (
                    <div className="p-1 sm:p-1.5 rounded-lg bg-amber-50/70 border border-amber-200/70 text-[7px] sm:text-[9px] font-mono text-slate-600 mb-1.5 sm:mb-2 truncate">
                      <span className="font-semibold text-amber-800">ID:</span>{' '}
                      <span className="text-slate-800 font-semibold truncate">{cert.credentialId}</span>
                    </div>
                  )}

                  {cert.orgDetails && (
                    <div className="text-[7px] sm:text-[9px] font-mono text-slate-400 mb-1.5 sm:mb-2 p-1 sm:p-1.5 rounded bg-slate-50 border border-slate-200/50 truncate">
                      {cert.orgDetails}
                    </div>
                  )}

                  <div>
                    <div className="text-[7px] sm:text-[9px] font-mono text-slate-500 mb-0.5 sm:mb-1 uppercase tracking-wider font-semibold flex items-center gap-0.5 sm:gap-1">
                      <CheckCircle className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-600" />
                      <span>Skills</span>
                    </div>
                    <div className="flex flex-wrap gap-0.5 sm:gap-1">
                      {cert.skills.slice(0, 4).map((skill) => (
                        <span
                          key={skill}
                          className="px-1 sm:px-2 py-0.5 rounded-full text-[6px] sm:text-[8px] font-mono font-medium bg-slate-100 text-slate-700 border border-slate-200 group-hover:border-emerald-300 group-hover:bg-emerald-50 group-hover:text-emerald-700 transition-all duration-200"
                        >
                          {skill}
                        </span>
                      ))}
                      {cert.skills.length > 4 && (
                        <span className="px-1 sm:px-2 py-0.5 rounded-full text-[6px] sm:text-[8px] font-mono font-medium bg-slate-100 text-slate-500 border border-slate-200">
                          +{cert.skills.length - 4}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-1.5 text-center text-[7px] font-mono text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity sm:hidden">
                    Tap to learn more →
                  </div>
                </div>

                <div className="p-2 sm:p-3 pt-1.5 sm:pt-2 border-t border-slate-100 bg-slate-50/50 flex flex-row items-center justify-between gap-1">
                  <div className="flex items-center gap-0.5 sm:gap-1.5 text-[7px] sm:text-[9px] font-mono text-slate-500">
                    <ShieldCheck className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-emerald-600" />
                    <span className="hidden xs:inline">Verified</span>
                  </div>
                  <div className="text-[7px] sm:text-[9px] font-mono font-medium text-emerald-600 flex items-center gap-0.5 group/btn transition-colors">
                    <span>Details</span>
                    <ChevronRight className="w-2.5 h-2.5 sm:w-3 sm:h-3 group-hover/btn:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center text-[11px] text-slate-500 font-mono border-t border-slate-200 pt-6">
            <span className="inline-flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-500" />
              All certificates are digitally verified and stored in the secure Google Drive repository.
              <a
                href={driveFolderUrl}
                target="_blank"
                rel="noreferrer"
                className="text-emerald-600 hover:text-emerald-700 font-semibold underline-offset-2 hover:underline"
              >
                Access all credentials here.
              </a>
            </span>
          </div>
        </div>
      </section>

      <CertificationModal cert={selectedCert} isOpen={isModalOpen} onClose={closeModal} />
    </>
  );
};