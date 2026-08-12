import { useState, useMemo } from 'react';
import { SlidersHorizontal, Grid, List, ChevronDown } from 'lucide-react';
import { mockCourses, categories } from '../../data/courses';
import CourseCard from '../../components/courses/CourseCard';
import SearchBar from '../../components/common/SearchBar';
import { DifficultyBadge } from '../../components/common/Badge';
import EmptyState, { SearchEmptyState, CardSkeleton } from '../../components/common/EmptyState';
import { useAuth } from '../../context/AuthContext';
import clsx from 'clsx';

const SORT_OPTIONS = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
];

const DIFFICULTIES = ['All', 'Beginner', 'Intermediate', 'Advanced'];

const CoursesPage = () => {
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [sortBy, setSortBy] = useState('popular');
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);

  const filteredCourses = useMemo(() => {
    let courses = mockCourses.filter((c) => c.isPublished);

    if (search.trim()) {
      const q = search.toLowerCase();
      courses = courses.filter((c) =>
        c.title.toLowerCase().includes(q) ||
        c.instructorName.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (selectedCategory !== 'All') {
      courses = courses.filter((c) => c.category === selectedCategory);
    }

    if (selectedDifficulty !== 'All') {
      courses = courses.filter((c) => c.difficulty === selectedDifficulty);
    }

    courses = [...courses].sort((a, b) => {
      switch (sortBy) {
        case 'rating': return b.rating - a.rating;
        case 'newest': return new Date(b.createdAt) - new Date(a.createdAt);
        case 'price-low': return a.price - b.price;
        case 'price-high': return b.price - a.price;
        default: return b.totalStudents - a.totalStudents; // popular
      }
    });

    return courses;
  }, [search, selectedCategory, selectedDifficulty, sortBy]);

  const enrolledIds = user?.enrolledCourses || [];
  const featured = mockCourses.filter((c) => c.isFeatured && c.isPublished);

  const categoryOptions = ['All', ...categories.map((c) => c.name)];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Explore Courses</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">
          Discover {mockCourses.length}+ expert-led courses across all skill levels
        </p>
      </div>

      {/* Search + filters bar */}
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search courses, topics, instructors..."
          className="flex-1"
          size="lg"
        />
        <div className="flex gap-2">
          <button
            onClick={() => setShowFilters((p) => !p)}
            className={clsx(
              'flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-colors',
              showFilters
                ? 'border-primary-500 bg-primary-50 text-primary-700 dark:bg-primary-900/20 dark:border-primary-600 dark:text-primary-400'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300'
            )}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </button>
          {/* Sort */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none pl-3 pr-8 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-600 focus:ring-2 focus:ring-primary-500 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300"
              aria-label="Sort courses"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>
          {/* View toggle */}
          <div className="flex items-center rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
            <button
              onClick={() => setViewMode('grid')}
              className={clsx('p-2.5 transition-colors', viewMode === 'grid' ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400' : 'bg-white text-slate-400 hover:text-slate-600 dark:bg-slate-800')}
              aria-label="Grid view"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={clsx('p-2.5 transition-colors', viewMode === 'list' ? 'bg-primary-50 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400' : 'bg-white text-slate-400 hover:text-slate-600 dark:bg-slate-800')}
              aria-label="List view"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Filters panel */}
      {showFilters && (
        <div className="card p-4 mb-6 animate-slide-up">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Category */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Category</p>
              <div className="flex flex-wrap gap-2">
                {categoryOptions.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={clsx(
                      'px-3 py-1.5 rounded-xl text-xs font-medium transition-colors border',
                      selectedCategory === cat
                        ? 'bg-primary-600 text-white border-primary-600'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-primary-400 bg-white dark:bg-slate-800'
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            {/* Difficulty */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">Difficulty</p>
              <div className="flex flex-wrap gap-2">
                {DIFFICULTIES.map((d) => (
                  <button
                    key={d}
                    onClick={() => setSelectedDifficulty(d)}
                    className={clsx(
                      'px-3 py-1.5 rounded-xl text-xs font-medium transition-colors border',
                      selectedDifficulty === d
                        ? 'bg-primary-600 text-white border-primary-600'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-primary-400 bg-white dark:bg-slate-800'
                    )}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
          </div>
          {(selectedCategory !== 'All' || selectedDifficulty !== 'All' || search) && (
            <button
              onClick={() => { setSelectedCategory('All'); setSelectedDifficulty('All'); setSearch(''); }}
              className="mt-3 text-sm text-red-600 dark:text-red-400 hover:underline font-medium"
            >
              Clear all filters
            </button>
          )}
        </div>
      )}

      {/* Featured courses (only when no filter applied) */}
      {!search && selectedCategory === 'All' && selectedDifficulty === 'All' && (
        <div className="mb-8">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-4">⭐ Featured Courses</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featured.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                showProgress={enrolledIds.includes(course.id)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Results */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">
            {search || selectedCategory !== 'All' || selectedDifficulty !== 'All'
              ? `${filteredCourses.length} results`
              : 'All Courses'}
          </h2>
        </div>

        {filteredCourses.length === 0 ? (
          search ? (
            <SearchEmptyState query={search} />
          ) : (
            <EmptyState title="No courses found" description="Try adjusting your filters." />
          )
        ) : (
          <div className={clsx(
            viewMode === 'grid'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'
              : 'flex flex-col gap-4'
          )}>
            {filteredCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                variant={viewMode === 'list' ? 'compact' : 'default'}
                showProgress={enrolledIds.includes(course.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CoursesPage;
