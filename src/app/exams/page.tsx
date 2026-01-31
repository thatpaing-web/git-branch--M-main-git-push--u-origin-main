'use client';

import { useEffect, useState } from 'react';
import { getExamResults } from '@/lib/firestoreService.ts';

const ExamsPage = () => {
  const [examResults, setExamResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchExamResults = async () => {
      try {
        const data = await getExamResults();
        setExamResults(data);
      } catch (err) {
        setError('Failed to fetch exam results.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchExamResults();
  }, []);

  if (loading) return <div className="text-center py-16">Loading exam results...</div>;
  if (error) return <div className="text-center py-16 text-red-600">Error: {error}</div>;
  if (examResults.length === 0) return <div className="text-center py-16">No exam results available.</div>;

  return (
    <section className="py-16 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-maroon mb-12">Exam Results</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {examResults.map((result) => (
            <div key={result.id} className="bg-golden-yellow rounded-lg shadow-lg overflow-hidden p-6">
              <h3 className="text-2xl font-bold text-maroon mb-2">Student ID: {result.studentId}</h3>
              <p className="text-maroon text-opacity-80">Subject: {result.subject}</p>
              <p className="text-maroon text-opacity-80">Score: {result.score}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExamsPage;
