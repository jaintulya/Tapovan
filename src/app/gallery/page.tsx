'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import PageBanner from '@/components/PageBanner';
import { X, Video, ChevronLeft, ChevronRight, ChevronDown, Maximize2 } from 'lucide-react';

interface PhotoItem {
  id: string;
  title: string;
  category: 'campus' | 'academics' | 'sports' | 'events';
  src: string;
  imageNote?: string;
}

interface CategoryGroup {
  id: 'campus' | 'academics' | 'sports' | 'events';
  title: string;
  badge: string;
  subtitle: string;
  photos: PhotoItem[];
}

export default function GalleryPage() {
  const [filter, setFilter] = useState<'all' | 'campus' | 'academics' | 'sports' | 'events'>('all');
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  // 4 Core Verified Categories (Zero Duplicates, Each Photo Unique)
  const categoryGroups: CategoryGroup[] = [
    {
      id: 'campus',
      badge: 'Campus & Architecture',
      title: 'School Campus & Infrastructure',
      subtitle: 'Academic building, courtyards, and open grounds near Tapovan Circle.',
      photos: [
        {
          id: 'c1',
          title: 'Campus Aerial View & Grounds',
          category: 'campus',
          src: '/assets/images/campus_aerial.jpg',
        },
        {
          id: 'c2',
          title: 'Main Academic Building',
          category: 'campus',
          src: '/assets/images/school_building.jpg',
        },
        {
          id: 'c3',
          title: 'Academic Wing & Verandas',
          category: 'campus',
          src: '/assets/images/campus_school_1.jpg',
        },
        {
          id: 'c4',
          title: 'Central Assembly Courtyard',
          category: 'campus',
          src: '/assets/images/campus_courtyard.jpg',
        },
        {
          id: 'c5',
          title: 'Tree-Lined Campus Pathway',
          category: 'campus',
          src: '/assets/images/campus_walk.jpg',
        },
        {
          id: 'c6',
          title: 'Morning Assembly Grounds',
          category: 'campus',
          src: '/assets/images/campus_assembly.jpg',
        },
        {
          id: 'c7',
          title: 'Tapovan School Bus Fleet',
          category: 'campus',
          src: '/assets/images/tapovan_school_bus.jpg',
          imageNote: 'AI-Generated Image',
        },
      ],
    },
    {
      id: 'academics',
      badge: 'Academics & Labs',
      title: 'Classrooms & Practical Laboratories',
      subtitle: 'Smart classrooms, science labs, and computer practicals.',
      photos: [
        {
          id: 'a1',
          title: 'Computer Lab Class Session',
          category: 'academics',
          src: '/assets/images/computer_lab_group.jpg',
        },
        {
          id: 'a2',
          title: 'Faculty Mentorship in IT Lab',
          category: 'academics',
          src: '/assets/images/computer_teacher_mentorship.jpg',
        },
        {
          id: 'a3',
          title: 'Students Performing Science Practicals',
          category: 'academics',
          src: '/assets/images/science_lab_students_1.jpg',
        },
        {
          id: 'a4',
          title: 'Chemistry Laboratory Workstations',
          category: 'academics',
          src: '/assets/images/science_chemistry.jpg',
        },
        {
          id: 'a5',
          title: 'Physics Lab Optics & Equipment',
          category: 'academics',
          src: '/assets/images/science_physics.jpg',
        },
        {
          id: 'a6',
          title: 'Composite Science Laboratory',
          category: 'academics',
          src: '/assets/images/science_lab.jpg',
        },
        {
          id: 'a7',
          title: 'Science Project Model Exhibition',
          category: 'academics',
          src: '/assets/images/science_exhibition.jpg',
        },
        {
          id: 'a8',
          title: 'Interactive Smart Class Presentation',
          category: 'academics',
          src: '/assets/images/presentation_1.jpg',
        },
        {
          id: 'a9',
          title: 'Classroom Reading Session',
          category: 'academics',
          src: '/assets/images/reading_1.jpg',
        },
        {
          id: 'a10',
          title: 'Attentive Classroom Study',
          category: 'academics',
          src: '/assets/images/student_sincere_study.jpg',
        },
      ],
    },
    {
      id: 'sports',
      badge: 'Sports & Athletics',
      title: 'Sports Meets, Athletics & Morning Yoga',
      subtitle: 'Sports day races, podium wins, and morning yoga.',
      photos: [
        {
          id: 's1',
          title: 'Open Sports Ground',
          category: 'sports',
          src: '/assets/images/sports_ground.jpg',
        },
        {
          id: 's2',
          title: 'Sports Day Running Track',
          category: 'sports',
          src: '/assets/images/sports_day_track.jpg',
        },
        {
          id: 's3',
          title: 'Track Sprint Competition',
          category: 'sports',
          src: '/assets/images/sports_day_action.jpg',
        },
        {
          id: 's4',
          title: 'Victory Podium & Medal Ceremony',
          category: 'sports',
          src: '/assets/images/sports_day_podium.jpg',
        },
        {
          id: 's5',
          title: 'Morning Yoga Session on Lawns',
          category: 'sports',
          src: '/assets/images/yoga_aerial.jpg',
        },
      ],
    },
    {
      id: 'events',
      badge: 'Events & Celebrations',
      title: 'Cultural Events, Assemblies & Annual Functions',
      subtitle: 'Morning prayers, march past, annual day, and music.',
      photos: [
        {
          id: 'e1',
          title: 'Morning Assembly Prayer',
          category: 'events',
          src: '/assets/images/prayer_1.jpg',
        },
        {
          id: 'e2',
          title: 'School March Past Parade',
          category: 'events',
          src: '/assets/images/parade_1.jpg',
        },
        {
          id: 'e3',
          title: 'Annual Function Anchoring & Speech',
          category: 'events',
          src: '/assets/images/annual_day_group_act.jpg',
        },
        {
          id: 'e4',
          title: 'Annual Day Stage Performance',
          category: 'events',
          src: '/assets/images/annual_day_celebration.jpg',
        },
        {
          id: 'e5',
          title: 'Traditional Lamp Lighting Ceremony',
          category: 'events',
          src: '/assets/images/annual_day_lights.jpg',
        },
        {
          id: 'e6',
          title: 'Traditional Folk Music Presentation',
          category: 'events',
          src: '/assets/images/school_activity.jpg',
        },
        {
          id: 'e7',
          title: 'Student Group Folk Dance',
          category: 'events',
          src: '/assets/images/annual_day_dance.jpg',
        },
        {
          id: 'e8',
          title: 'Annual Day Theatrical Skit',
          category: 'events',
          src: '/assets/images/annual_day_drama.jpg',
        },
        {
          id: 'e9',
          title: 'Campus Celebrations Canopy',
          category: 'events',
          src: '/assets/images/dsc00006_optimized.jpg',
        },
      ],
    },
  ];

  const visibleGroups = filter === 'all'
    ? categoryGroups
    : categoryGroups.filter((g) => g.id === filter);

  const displayedPhotos = visibleGroups.flatMap((g) => g.photos);

  // Editorial magazine-style collage layout per category group (zero orphan gaps on mobile 2-col & desktop 4-col)
  const getTileLayout = (groupId: CategoryGroup['id'], idx: number): { cardSpan: string; imgRatio: string } => {
    if (groupId === 'campus') {
      // 7 items: mobile wide -> tall+2 -> pair -> wide | desktop 2x2 hero + 4 + 2 wide
      const map: Record<number, { cardSpan: string; imgRatio: string }> = {
        0: { cardSpan: 'col-span-2 md:col-span-2 md:row-span-2', imgRatio: 'aspect-[16/10] md:aspect-auto md:min-h-[340px]' },
        1: { cardSpan: 'col-span-1 row-span-2 md:col-span-1 md:row-span-1', imgRatio: 'min-h-[240px] md:min-h-0 md:aspect-[4/3]' },
        2: { cardSpan: 'col-span-1 md:col-span-1', imgRatio: 'aspect-square md:aspect-[4/3]' },
        3: { cardSpan: 'col-span-1 md:col-span-1', imgRatio: 'aspect-square md:aspect-[4/3]' },
        4: { cardSpan: 'col-span-1 md:col-span-1', imgRatio: 'aspect-[4/3]' },
        5: { cardSpan: 'col-span-1 md:col-span-2', imgRatio: 'aspect-[4/3] md:aspect-[16/9]' },
        6: { cardSpan: 'col-span-2 md:col-span-2', imgRatio: 'aspect-[16/9]' },
      };
      return map[idx];
    }

    if (groupId === 'academics') {
      // 10 items: mobile wide -> tall+2 -> pair -> wide -> tall+2 | desktop 2x2 + 4 + 2w+2w + 2w+1+1
      const map: Record<number, { cardSpan: string; imgRatio: string }> = {
        0: { cardSpan: 'col-span-2 md:col-span-2 md:row-span-2', imgRatio: 'aspect-[16/10] md:aspect-auto md:min-h-[340px]' },
        1: { cardSpan: 'col-span-1 row-span-2 md:col-span-1 md:row-span-1', imgRatio: 'min-h-[240px] md:min-h-0 md:aspect-[4/3]' },
        2: { cardSpan: 'col-span-1 md:col-span-1', imgRatio: 'aspect-square md:aspect-[4/3]' },
        3: { cardSpan: 'col-span-1 md:col-span-1', imgRatio: 'aspect-square md:aspect-[4/3]' },
        4: { cardSpan: 'col-span-1 md:col-span-1', imgRatio: 'aspect-[4/3]' },
        5: { cardSpan: 'col-span-1 md:col-span-2', imgRatio: 'aspect-[4/3] md:aspect-[16/9]' },
        6: { cardSpan: 'col-span-2 md:col-span-2', imgRatio: 'aspect-[16/9]' },
        7: { cardSpan: 'col-span-1 row-span-2 md:col-span-2 md:row-span-1', imgRatio: 'min-h-[240px] md:min-h-0 md:aspect-[16/9]' },
        8: { cardSpan: 'col-span-1 md:col-span-1', imgRatio: 'aspect-square md:aspect-[4/3]' },
        9: { cardSpan: 'col-span-1 md:col-span-1', imgRatio: 'aspect-square md:aspect-[4/3]' },
      };
      return map[idx];
    }

    if (groupId === 'sports') {
      // 5 items: mobile wide -> portrait pair -> landscape pair | desktop 2x2 hero + 4 tiles
      const map: Record<number, { cardSpan: string; imgRatio: string }> = {
        0: { cardSpan: 'col-span-2 md:col-span-2 md:row-span-2', imgRatio: 'aspect-[16/10] md:aspect-auto md:min-h-[340px]' },
        1: { cardSpan: 'col-span-1 md:col-span-1', imgRatio: 'aspect-[3/4] md:aspect-[4/3]' },
        2: { cardSpan: 'col-span-1 md:col-span-1', imgRatio: 'aspect-[3/4] md:aspect-[4/3]' },
        3: { cardSpan: 'col-span-1 md:col-span-1', imgRatio: 'aspect-[4/3]' },
        4: { cardSpan: 'col-span-1 md:col-span-1', imgRatio: 'aspect-[4/3]' },
      };
      return map[idx];
    }

    // Events (9 items): mobile wide -> tall+2 -> pair -> tall+2 | desktop 2x2 + 4 + 4 row
    const eventsMap: Record<number, { cardSpan: string; imgRatio: string }> = {
      0: { cardSpan: 'col-span-2 md:col-span-2 md:row-span-2', imgRatio: 'aspect-[16/10] md:aspect-auto md:min-h-[340px]' },
      1: { cardSpan: 'col-span-1 row-span-2 md:col-span-1 md:row-span-1', imgRatio: 'min-h-[240px] md:min-h-0 md:aspect-[4/3]' },
      2: { cardSpan: 'col-span-1 md:col-span-1', imgRatio: 'aspect-square md:aspect-[4/3]' },
      3: { cardSpan: 'col-span-1 md:col-span-1', imgRatio: 'aspect-square md:aspect-[4/3]' },
      4: { cardSpan: 'col-span-1 md:col-span-1', imgRatio: 'aspect-[4/3]' },
      5: { cardSpan: 'col-span-1 md:col-span-1', imgRatio: 'aspect-[4/3]' },
      6: { cardSpan: 'col-span-1 row-span-2 md:col-span-1 md:row-span-1', imgRatio: 'min-h-[240px] md:min-h-0 md:aspect-[4/3]' },
      7: { cardSpan: 'col-span-1 md:col-span-1', imgRatio: 'aspect-square md:aspect-[4/3]' },
      8: { cardSpan: 'col-span-1 md:col-span-1', imgRatio: 'aspect-square md:aspect-[4/3]' },
    };
    return eventsMap[idx] || { cardSpan: 'col-span-1', imgRatio: 'aspect-[4/3]' };
  };

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activePhotoIndex === null) return;
      if (e.key === 'Escape') {
        setActivePhotoIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActivePhotoIndex((prev) => (prev !== null && prev < displayedPhotos.length - 1 ? prev + 1 : 0));
      } else if (e.key === 'ArrowLeft') {
        setActivePhotoIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : displayedPhotos.length - 1));
      }
    };
    if (activePhotoIndex !== null) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [activePhotoIndex, displayedPhotos.length]);

  const activePhoto = activePhotoIndex !== null ? displayedPhotos[activePhotoIndex] : null;

  return (
    <>
      {/* Page Title Banner with Genuine School Photograph */}
      <PageBanner
        title="Campus Photo & Video Gallery"
        description="Photos and videos of daily school life, smart classrooms, labs, sports, and celebrations."
        image="/assets/images/campus_aerial.jpg"
        alt="Tapovan Vatsalyadham Campus Aerial View"
        breadcrumbs={[{ label: 'Photo & Video Gallery' }]}
      />

      {/* Filter Bar: Dropdown on Phone (sm:hidden), Pill Tabs on Tablet & Desktop */}
      <section className="py-4 bg-white border-b border-[#e5e1d8] sticky top-16 sm:top-20 z-20 backdrop-blur-md bg-white/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Mobile Phone Category Dropdown */}
          <div className="sm:hidden">
            <label htmlFor="gallery-category-select" className="block text-sm font-bold text-black mb-1.5">
              Select Photo Category:
            </label>
            <div className="relative">
              <select
                id="gallery-category-select"
                value={filter}
                onChange={(e) => {
                  setFilter(e.target.value as typeof filter);
                  setActivePhotoIndex(null);
                }}
                aria-label="Select photo gallery category"
                className="w-full appearance-none rounded-lg border-2 border-[#2d524f] bg-white py-3 pl-4 pr-10 text-base font-bold text-black shadow-xs focus:outline-none focus:ring-2 focus:ring-[#c29b38]"
              >
                <option value="all">All Photos</option>
                <option value="campus">Campus &amp; Grounds</option>
                <option value="academics">Academics &amp; Labs</option>
                <option value="sports">Sports &amp; Athletics</option>
                <option value="events">Events &amp; Celebrations</option>
              </select>
              <ChevronDown className="w-5 h-5 text-black pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Desktop & Tablet Category Filter Tabs */}
          <div className="hidden sm:flex flex-wrap items-center gap-2.5">
            {[
              { id: 'all', label: 'All Photos' },
              { id: 'campus', label: 'Campus & Grounds' },
              { id: 'academics', label: 'Academics & Labs' },
              { id: 'sports', label: 'Sports & Athletics' },
              { id: 'events', label: 'Events & Celebrations' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setFilter(tab.id as typeof filter);
                  setActivePhotoIndex(null);
                }}
                className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#2d524f] text-white shadow-sm'
                    : 'bg-[#faf9f5] text-black border border-[#d6d0c4] hover:border-[#2d524f]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="bg-[#faf9f5] py-6 sm:py-14">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-8 sm:space-y-16">

          {/* Official Campus Drone Video Section - Only shown for 'all' and 'campus' tabs */}
          {(filter === 'all' || filter === 'campus') && (
            <section id="campus-video" className="scroll-mt-28">
              <div className="bg-[#1e3835] text-white rounded-xl sm:rounded-2xl border border-[#2c534f] shadow-lg overflow-hidden">
                <div className="p-5 sm:p-7 border-b border-[#2c534f] flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-[#dfc488] text-xs sm:text-sm font-bold uppercase tracking-widest mb-1">
                      <Video className="w-4 h-4 text-[#c29b38]" /> Official Campus Video Tour
                    </div>
                    <h2 className="text-xl sm:text-2xl font-serif font-bold text-white">
                      Campus Drone Video Tour &amp; Aerial Showcase
                    </h2>
                    <p className="text-white text-sm sm:text-base mt-1 max-w-2xl leading-relaxed">
                      Aerial drone tour of our campus building, sports grounds, and surroundings near Tapovan Circle.
                    </p>
                  </div>
                  <span className="self-start md:self-auto bg-white/15 text-white text-xs sm:text-sm font-bold px-3.5 py-1.5 rounded-full border border-white/25 whitespace-nowrap">
                    Campus Walkthrough Video
                  </span>
                </div>

                {/* Video Player */}
                <div className="relative aspect-video w-full bg-black overflow-hidden">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster="/assets/images/campus_aerial.jpg"
                    className="w-full h-full object-cover"
                  >
                    <source src="/assets/videos/hero-campus.mp4" type="video/mp4" />
                    Your browser does not support HTML5 video playback.
                  </video>
                </div>
              </div>
            </section>
          )}

          {/* Editorial Album Chapters */}
          {visibleGroups.map((group) => (
            <section key={group.id} aria-labelledby={`gallery-heading-${group.id}`} className="space-y-4 sm:space-y-6">
              {/* Chapter Heading */}
              <div className="border-b border-[#dcd6c8] pb-3 sm:pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#6d4f23]">
                    {group.badge}
                  </span>
                  <h2 id={`gallery-heading-${group.id}`} className="text-2xl sm:text-3xl font-serif font-extrabold text-[#1e3835] mt-0.5">
                    {group.title}
                  </h2>
                  <p className="text-sm sm:text-base text-black mt-1 max-w-2xl">
                    {group.subtitle}
                  </p>
                </div>
              </div>

              {/* Asymmetric Editorial Mosaic Grid (2-col magazine layout on phone, 4-col on tablet/desktop) */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 grid-flow-row-dense">
                {group.photos.map((photo, idx) => {
                  const layout = getTileLayout(group.id, idx);
                  const globalIdx = displayedPhotos.findIndex((p) => p.id === photo.id);
                  const isWide = layout.cardSpan.includes('col-span-2');

                  return (
                    <figure
                      key={photo.id}
                      className={`${layout.cardSpan} gallery-tile group flex flex-col h-full bg-white rounded-lg border border-[#d6d0c4] overflow-hidden shadow-xs hover:border-[#2d524f] hover:shadow-md transition-all`}
                    >
                      <button
                        type="button"
                        onClick={() => setActivePhotoIndex(globalIdx)}
                        aria-label={`View enlarged photo: ${photo.title}`}
                        className="flex flex-col flex-1 w-full h-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#c29b38]"
                      >
                        <div className={`relative w-full flex-1 overflow-hidden bg-[#ece8df] ${layout.imgRatio}`}>
                          <Image
                            src={photo.src}
                            alt={photo.title}
                            fill
                            sizes={isWide ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 50vw, 25vw'}
                            className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                          />
                        </div>

                        <figcaption className="px-2.5 py-2 sm:px-3.5 sm:py-2.5 bg-white border-t border-[#e5e1d8] shrink-0 w-full flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <span className="block text-xs sm:text-sm font-bold text-black group-hover:text-[#1e3835] leading-snug line-clamp-2">
                              {photo.title}
                            </span>
                            {photo.imageNote && (
                              <span className="block text-[11px] font-medium text-[#6d4f23] italic mt-0.5">
                                {photo.imageNote}
                              </span>
                            )}
                          </div>
                          <Maximize2 className="w-3.5 h-3.5 text-black/55 group-hover:text-[#1e3835] shrink-0 transition-colors" aria-hidden="true" />
                        </figcaption>
                      </button>
                    </figure>
                  );
                })}
              </div>
            </section>
          ))}

        </div>
      </div>

      {/* Accessible Full-Screen Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-150"
          onClick={() => setActivePhotoIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image Preview"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={() => setActivePhotoIndex(null)}
            className="fixed top-4 right-4 sm:top-6 sm:right-6 z-[70] w-11 h-11 bg-white/20 hover:bg-white/30 text-white rounded-full flex items-center justify-center backdrop-blur-md shadow-lg border border-white/30 transition-all active:scale-95 cursor-pointer"
            aria-label="Close Lightbox (Esc)"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Previous Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActivePhotoIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : displayedPhotos.length - 1));
            }}
            className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-[70] w-11 h-11 bg-white/20 hover:bg-white/30 text-white rounded-full flex items-center justify-center backdrop-blur-md shadow-lg border border-white/30 transition-all active:scale-95 cursor-pointer"
            aria-label="Previous Image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActivePhotoIndex((prev) => (prev !== null && prev < displayedPhotos.length - 1 ? prev + 1 : 0));
            }}
            className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-[70] w-11 h-11 bg-white/20 hover:bg-white/30 text-white rounded-full flex items-center justify-center backdrop-blur-md shadow-lg border border-white/30 transition-all active:scale-95 cursor-pointer"
            aria-label="Next Image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div
            className="relative max-w-4xl w-full mx-auto p-2 sm:p-4 flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-[78vh]">
              <Image
                src={activePhoto.src}
                alt={activePhoto.title}
                fill
                sizes="95vw"
                priority
                className="rounded-lg object-contain"
              />
            </div>
            <div className="mt-3 text-center px-4">
              <p className="text-white text-base font-semibold font-serif">
                {activePhoto.title}
              </p>
              {activePhoto.imageNote && (
                <p className="text-[#dfc488] text-xs italic mt-0.5">
                  {activePhoto.imageNote}
                </p>
              )}
              <p className="text-white/90 text-sm mt-1">
                Photo {(activePhotoIndex ?? 0) + 1} of {displayedPhotos.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
