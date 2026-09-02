'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { internsData, Intern } from '@/data/interns';

// Component to handle intern avatar gracefully
function InternAvatar({ name, image, isBestPerformer }: { name: string; image: string; isBestPerformer?: boolean }) {
  const [imgError, setImgError] = useState(false);

  // Generate initials
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div className="relative w-32 h-32 mx-auto mb-5">
      <div
        className={`w-full h-full rounded-full overflow-hidden border-4 transition-all duration-300 ${
          isBestPerformer
            ? 'border-amber-400 shadow-lg shadow-amber-500/20 group-hover:scale-105'
            : 'border-white shadow-md group-hover:border-primary group-hover:scale-105'
        }`}
      >
        {!imgError && image ? (
          <Image
            src={image}
            alt={name}
            width={160}
            height={160}
            className="w-full h-full object-cover object-center"
            onError={() => setImgError(true)}
            unoptimized
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary to-[#0F2540] flex items-center justify-center text-white font-black text-2xl">
            {initials}
          </div>
        )}
      </div>

      {isBestPerformer && (
        <div
          className="absolute -bottom-2 -right-1 bg-amber-400 text-amber-950 p-1.5 rounded-full shadow-md border-2 border-white"
          title="Best Performer"
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </div>
      )}
    </div>
  );
}

export default function InternsPage() {
  const [searchQuery, setSearchQuery] = useState('');

  // Extract best performers
  const bestPerformers = useMemo(() => {
    return internsData.filter((intern) => intern.isBestPerformer);
  }, []);

  // Filter all interns based on live search
  const filteredAllInterns = useMemo(() => {
    if (!searchQuery.trim()) return internsData;
    const query = searchQuery.toLowerCase();
    return internsData.filter(
      (intern) =>
        intern.name.toLowerCase().includes(query) ||
        intern.college.toLowerCase().includes(query) ||
        intern.role.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  return (
    <div className="bg-white min-h-screen">
      {/* ━━━ HERO SECTION ━━━ */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-24 bg-gradient-to-b from-[#0F2540] via-primary to-[#0e3b63] text-white overflow-hidden">
        {/* Background decorative circles */}
        <div className="absolute top-1/4 -right-20 w-96 h-96 bg-pale-green/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-primary-dark/40 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          {/* Breadcrumb */}
          <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-white/60 mb-6">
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
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-pale-green text-xs font-black uppercase tracking-widest mb-6 border border-white/10">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              Empowering Next-Gen Talent
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight mb-6 leading-tight">
              Our Interns & <span className="text-pale-green">Innovators</span>
            </h1>

            <p className="text-white/80 text-lg md:text-xl max-w-3xl mx-auto font-medium leading-relaxed mb-10">
              Celebrating dedicated students and young researchers from leading institutions who contribute their passion, curiosity, and technical skill to advance HAIFOS&apos;s digital inclusion and research initiatives.
            </p>

            {/* Jump links */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm font-bold">
              <a
                href="#best-performers"
                className="bg-amber-400 hover:bg-amber-300 text-amber-950 px-6 py-3 rounded-full transition-all duration-300 shadow-lg shadow-amber-400/25 flex items-center gap-2"
              >
                <span>⭐ Best Performers</span>
              </a>
              <a
                href="#all-interns"
                className="bg-white/15 hover:bg-white/25 text-white border border-white/20 px-6 py-3 rounded-full transition-all duration-300 backdrop-blur-md flex items-center gap-2"
              >
                <span>👥 All Interns ({internsData.length})</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ━━━ SECTION 1: BEST PERFORMERS ━━━ */}
      <section id="best-performers" className="section-padding bg-gradient-to-b from-amber-50/40 via-white to-soft-grey relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 border border-amber-300/60 text-amber-800 text-xs font-black uppercase tracking-widest mb-4">
              <span>⭐</span> Hall of Fame
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">
              Best Performers
            </h2>
            <p className="text-text-muted text-base sm:text-lg max-w-2xl mx-auto">
              Recognizing interns who demonstrated exceptional dedication, leadership, and outstanding excellence during their internship at HAIFOS.
            </p>
          </div>

          {/* Best Performers Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {bestPerformers.map((intern, idx) => (
              <motion.div
                key={intern.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group relative bg-white rounded-3xl p-8 border-2 border-amber-300 shadow-xl shadow-amber-500/5 hover:shadow-2xl hover:shadow-amber-500/15 transition-all duration-300 flex flex-col items-center text-center overflow-hidden"
              >
                {/* Top ribbon badge */}
                <div className="absolute top-4 right-4">
                  <span className="bg-amber-100 text-amber-800 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full border border-amber-300/60">
                    ★ Best Performer
                  </span>
                </div>

                {/* Avatar with fallback */}
                <InternAvatar
                  name={intern.name}
                  image={intern.image}
                  isBestPerformer={true}
                />

                {/* Intern Info */}
                <h3 className="font-black text-xl text-gray-900 mb-1.5 group-hover:text-primary transition-colors">
                  {intern.name}
                </h3>

                <p className="text-primary font-bold text-sm mb-4 leading-snug">
                  {intern.role}
                </p>

                {/* College Info */}
                <div className="mt-auto w-full pt-4 border-t border-gray-100 flex items-center justify-center gap-2 text-xs font-semibold text-gray-600">
                  <svg className="w-4 h-4 text-primary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
                  </svg>
                  <span>{intern.college}</span>
                </div>

                {intern.awardTitle && (
                  <div className="mt-3 w-full bg-amber-50 text-amber-900 text-[11px] font-bold py-1.5 px-3 rounded-lg border border-amber-200/80">
                    {intern.awardTitle}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━ SECTION 2: ALL INTERNS ━━━ */}
      <section id="all-interns" className="section-padding bg-white relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-black uppercase tracking-widest mb-4">
              <span>👥</span> Directory
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">
              All Interns
            </h2>
            <p className="text-text-muted text-base sm:text-lg max-w-2xl mx-auto mb-8">
              Explore the complete roster of energetic learners who have partnered with HAIFOS across various technical and community research domains.
            </p>

            {/* Live Search Bar */}
            <div className="max-w-md mx-auto relative">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, college, or role..."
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

          {/* All Interns Grid */}
          {filteredAllInterns.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredAllInterns.map((intern, idx) => (
                <motion.div
                  key={intern.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: (idx % 4) * 0.08 }}
                  viewport={{ once: true }}
                  className="group bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300 flex flex-col items-center text-center relative"
                >
                  {intern.isBestPerformer && (
                    <div className="absolute top-3.5 right-3.5">
                      <span className="bg-amber-100 text-amber-800 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full border border-amber-300">
                        ⭐ Top Performer
                      </span>
                    </div>
                  )}

                  {/* Avatar with fallback */}
                  <InternAvatar
                    name={intern.name}
                    image={intern.image}
                    isBestPerformer={intern.isBestPerformer}
                  />

                  {/* Name */}
                  <h3 className="font-black text-lg text-gray-900 mb-1 group-hover:text-primary transition-colors">
                    {intern.name}
                  </h3>

                  {/* Role */}
                  <p className="text-primary font-bold text-xs mb-4 leading-snug">
                    {intern.role}
                  </p>

                  {/* College */}
                  <div className="mt-auto w-full pt-3.5 border-t border-gray-100 flex items-center justify-center gap-1.5 text-xs font-semibold text-gray-600">
                    <svg className="w-4 h-4 text-primary/70 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path d="M12 14l9-5-9-5-9 5 9 5z" />
                      <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
                    </svg>
                    <span>{intern.college}</span>
                  </div>
                </motion.div>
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
                No intern matches &ldquo;{searchQuery}&rdquo;. Try another name, college, or role.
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
