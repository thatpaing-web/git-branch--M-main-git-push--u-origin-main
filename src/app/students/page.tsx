'use client';

import { useEffect, useState } from 'react';
import { searchStudents } from '@/lib/firestoreService.ts';

const StudentsPage = () => {
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAllStudents = async () => {
      try {
        // Fetch all students without a specific search term or field
        const data = await searchStudents('', 'name'); // Assuming 'name' as default if no search is applied
        setStudents(data);
      } catch (err) {
        setError('Failed to fetch students.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAllStudents();
  }, []);

  if (loading) return <div className="text-center py-16">Loading students...</div>;
  if (error) return <div className="text-center py-16 text-red-600">Error: {error}</div>;
  if (students.length === 0) return <div className="text-center py-16">No students available.</div>;

  return (
    <section className="py-16 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-maroon mb-12">Our Students</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {students.map((student) => (
            <div key={student.id} className="bg-golden-yellow rounded-lg shadow-lg overflow-hidden p-6">
              <h3 className="text-2xl font-bold text-maroon mb-2">{student.name}</h3>
              <p className="text-maroon text-opacity-80">Year: {student.year}</p>
              <p className="text-maroon text-opacity-80 mt-2">{student.biography}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StudentsPage;
