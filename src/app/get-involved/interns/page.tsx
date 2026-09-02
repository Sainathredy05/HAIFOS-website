'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { internsData, Intern } from '@/data/interns';
import heroCoverImg from '@/images/Digital literacy_Workshop/IMG_20250621_162252.jpg';

function InternCard({ intern, isHighlight = false }: { intern: Intern; isHighlight?: boolean }) {
  const [imgError, setImgError] = useState(false);

  const initials = intern.name
    .split(' ')
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`group relative bg-white rounded-3xl p-6 sm:p-7 flex flex-col items-center text-center transition-all duration-300 ${
        isHighlight
          ? 'border-2 border-amber-300 shadow-xl shadow-amber-500/10 hover:shadow-2xl hover:shadow-amber-500/20 hover:-translate-y-1'
          : 'border border-gray-100 shadow-sm hover:shadow-xl hover:border-primary/30 hover:-translate-y-1'
      }`}
    >
      {/* Best Intern Badge */}
      {intern.isBestPerformer && (
        <div className="absolute top-4 right-4 z-10">
          <span className="bg-amber-400 text-amber-950 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
            <span>⭐</span> Best Intern
          </span>
        </div>
      )}

      {/* 1. PHOTO */}
      <div className="relative w-36 h-36 sm:w-40 sm:h-40 rounded-2xl overflow-hidden mb-5 bg-gray-100 shadow-md transition-all duration-300 group-hover:scale-105">
        {!imgError && intern.image ? (
          <Image
            src={intern.image}
            alt={intern.name}
            fill
            className="object-cover object-top"
            sizes="(max-width: 768px) 160px, 180px"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary to-[#0F2540] flex items-center justify-center text-white font-black text-2xl">
            {initials}
          </div>
        )}
      </div>

      {/* 2. NAME */}
      <h3 className="font-black text-xl text-gray-900 mb-1.5 group-hover:text-primary transition-colors">
        {intern.name}
      </h3>

      {/* 3. ROLE */}
      <div className="mb-3">
        <span className="inline-block px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-wide">
          {intern.role}
        </span>
      </div>

      {/* 4. COLLEGE */}
      <div className="w-full pt-3 border-t border-gray-100 flex items-center justify-center gap-1.5 text-xs font-semibold text-gray-600 mb-3">
        <svg className="w-4 h-4 text-primary/70 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path d="M12 14l9-5-9-5-9 5 9 5z" />
          <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
        </svg>
        <span className="line-clamp-2">{intern.college}</span>
      </div>

      {/* 5. INTAKE */}
      <div className="mt-auto w-full pt-2 flex items-center justify-center">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-gray-500 bg-soft-grey px-3 py-1.5 rounded-lg border border-gray-200">
          <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          Intake: <span className="text-gray-900 font-black">{intern.intake}</span>
        </span>
      </div>
    </motion.div>
  );
}

export default function InternsPage() {
  const [searchQuery, setSearchQuery] = useState('');

  // 1. Best Interns
  const bestInterns = useMemo(() => {
    return internsData.filter((intern) => intern.isBestPerformer);
  }, []);

  // 2. All Interns (filtered by live search)
  const filteredAllInterns = useMemo(() => {
    if (!searchQuery.trim()) return internsData;
    const q = searchQuery.toLowerCase();
    return internsData.filter(
      (intern) =>
        intern.name.toLowerCase().includes(q) ||
        intern.role.toLowerCase().includes(q) ||
        intern.college.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  return (
    <div className="bg-white min-h-screen">
      {/* ━━━ HERO / COVER SECTION ━━━ */}
      <section className="relative h-[62vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <Image
          src={heroCoverImg}
          alt="HAIFOS Interns and Innovators Cover"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F2540]/80 via-primary/75 to-[#0F2540]/90" />

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-16">
          {/* Breadcrumbs */}
          <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-white/70 mb-5">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/get-involved" className="hover:text-white transition-colors">Get Involved</Link>
            <span>/</span>
            <span className="text-pale-green">Interns</span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-pale-green text-xs font-black uppercase tracking-widest mb-6 border border-white/15">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              HAIFOS Student Innovators
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white tracking-tight mb-5 leading-tight">
              Our Interns & <span className="text-pale-green">Innovators</span>
            </h1>

            <p className="text-white/85 text-base sm:text-lg md:text-xl max-w-3xl mx-auto font-medium leading-relaxed mb-8">
              Celebrating dedicated students from premier institutions who drive digital innovation, research, and community impact with HAIFOS.
            </p>

            {/* Quick jump navigation */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-bold">
              <a
                href="#best-interns"
                className="bg-amber-400 hover:bg-amber-300 text-amber-950 px-7 py-3 rounded-full transition-all duration-300 shadow-lg shadow-amber-400/25 flex items-center gap-2 font-black"
              >
                <span>⭐ Best Interns</span>
              </a>
              <a
                href="#list-of-interns"
                className="bg-white/15 hover:bg-white/25 text-white border border-white/25 px-7 py-3 rounded-full transition-all duration-300 backdrop-blur-md flex items-center gap-2"
              >
                <span>👥 List of Interns ({internsData.length})</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ━━━ SECTION 1: BEST INTERNS ━━━ */}
      <section id="best-interns" className="section-padding bg-gradient-to-b from-amber-50/40 via-white to-soft-grey relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 border border-amber-300/60 text-amber-800 text-xs font-black uppercase tracking-widest mb-4">
              <span>⭐</span> Hall of Fame
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">
              Best Interns
            </h2>
            <p className="text-text-muted text-base sm:text-lg max-w-2xl mx-auto">
              Recognizing interns who demonstrated outstanding performance, dedication, and impactful contributions during their tenure.
            </p>
          </div>

          {/* Grid of Best Interns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {bestInterns.map((intern) => (
              <InternCard key={intern.id} intern={intern} isHighlight={true} />
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ SECTION 2: LIST OF INTERNS ━━━ */}
      <section id="list-of-interns" className="section-padding bg-white relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-black uppercase tracking-widest mb-4">
              <span>👥</span> Directory
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">
              List of Interns
            </h2>
            <p className="text-text-muted text-base sm:text-lg max-w-2xl mx-auto mb-8">
              Explore our complete cohort of talented interns contributing across analytics, design, research, and operations.
            </p>

            {/* Live Search Bar */}
            <div className="max-w-md mx-auto relative">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, role, or college..."
                  className="w-full bg-soft-grey border border-gray-200 focus:border-primary focus:bg-white text-gray-900 text-sm font-medium rounded-2xl pl-12 pr-10 py-3.5 outline-none transition-all shadow-sm"
                />
                <div className="absolute left-4 text-gray-400 pointer-events-none">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-4 text-gray-400 hover:text-gray-600 transition-colors"
                    aria-label="Clear search"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
              <div className="text-xs text-text-muted mt-2.5 flex justify-between px-2">
                <span>
                  Showing {filteredAllInterns.length} of {internsData.length} interns
                </span>
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="text-primary hover:underline font-bold"
                  >
                    Reset Filter
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* List of Interns Grid */}
          {filteredAllInterns.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {filteredAllInterns.map((intern) => (
                <InternCard key={intern.id} intern={intern} isHighlight={intern.isBestPerformer} />
              ))}
            </div>
          ) : (
            <div className="bg-soft-grey rounded-3xl p-12 text-center max-w-lg mx-auto border border-gray-200">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400 shadow-sm">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-black text-gray-900 mb-2">No interns found</h3>
              <p className="text-text-muted text-sm mb-6">
                No intern matches &ldquo;{searchQuery}&rdquo;. Try another name, role, or college.
              </p>
              <button
                onClick={() => setSearchQuery('')}
                className="btn-primary py-2.5 px-6 text-xs font-bold"
              >
                Clear Search
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ━━━ SECTION 3: CALL TO ACTION ━━━ */}
      <section className="section-padding bg-soft-grey border-t border-gray-100">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-primary to-[#0F2540] rounded-3xl p-8 sm:p-14 text-white shadow-2xl relative overflow-hidden text-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none" />

            <span className="text-xs font-black uppercase tracking-[0.25em] text-pale-green mb-3 block">
              Join Our Mission
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-5 leading-tight">
              Ready to Intern with HAIFOS?
            </h2>
            <p className="text-white/80 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-8">
              Gain hands-on experience, tackle high-impact rural and technology projects, and build real-world solutions that transform communities.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="mailto:info@haifos.org?subject=Internship Application - [Your Name]"
                className="bg-pale-green hover:bg-white text-[#0F2540] transition-all font-black px-8 py-4 rounded-xl text-sm shadow-xl hover:scale-105"
              >
                Apply for an Internship
              </a>
              <Link
                href="/contact"
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all font-bold px-8 py-4 rounded-xl text-sm backdrop-blur-sm"
              >
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
