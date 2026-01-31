'use client';

import { Search as SearchIcon } from 'lucide-react';
import { useState } from 'react';
import { searchStudents } from '@/lib/firestoreService.ts';

const Search = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchField, setSearchField] = useState<'name' | 'year'>('name');
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await searchStudents(searchTerm, searchField);
      setStudents(data);
    } catch (err) {
      setError('Failed to search students.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-16 bg-golden-yellow">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-maroon mb-12">Find a Student Biography</h2>
        <div className="flex justify-center mb-8">
          <div className="relative w-full max-w-md flex space-x-2">
            <select
              className="p-4 rounded-full border-2 border-maroon focus:outline-none focus:border-deep-maroon text-maroon bg-white"
              value={searchField}
              onChange={(e) => setSearchField(e.target.value as 'name' | 'year')}
            >
              <option value="name">Name</option>
              <option value="year">Year</option>
            </select>
            <input
              type="text"
              placeholder={`Search by student ${searchField}...`}
              className="flex-grow p-4 pl-12 rounded-full border-2 border-maroon focus:outline-none focus:border-deep-maroon text-maroon"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button
              onClick={handleSearch}
              className="bg-maroon text-golden-yellow px-6 py-3 rounded-full flex items-center justify-center hover:bg-deep-maroon transition-colors"
              disabled={loading}
            >
              {loading ? 'Searching...' : <SearchIcon size={24} />}
            </button>
          </div>
        </div>
        {loading && <div className="text-center">Searching...</div>}
        {error && <div className="text-center text-red-600">Error: {error}</div>}
        {!loading && !error && students.length === 0 && searchTerm && (
          <div className="text-center">No students found.</div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
          {students.map((student) => (
            <div key={student.id} className="bg-white dark:bg-gray-700 rounded-lg shadow-lg overflow-hidden">
              <div className="p-6">
                <h3 className="text-2xl font-bold text-maroon mb-2">{student.name}</h3>
                <p className="text-gray-700 dark:text-gray-300">Year: {student.year}</p>
                <p className="text-gray-700 dark:text-gray-300 mt-2">{student.biography}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Search;
