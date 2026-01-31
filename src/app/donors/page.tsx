'use client';

import { useEffect, useState } from 'react';
import { getDonors } from '@/lib/firestoreService.ts';

const DonorsPage = () => {
  const [donors, setDonors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDonors = async () => {
      try {
        const data = await getDonors();
        setDonors(data);
      } catch (err) {
        setError('Failed to fetch donors.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDonors();
  }, []);

  if (loading) return <div className="text-center py-16">Loading donors...</div>;
  if (error) return <div className="text-center py-16 text-red-600">Error: {error}</div>;
  if (donors.length === 0) return <div className="text-center py-16">No donors available.</div>;

  return (
    <section className="py-16 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-maroon mb-12">Our Donors</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {donors.map((donor) => (
            <div key={donor.id} className="bg-golden-yellow rounded-lg shadow-lg overflow-hidden p-6">
              <h3 className="text-2xl font-bold text-maroon mb-2">{donor.name}</h3>
              {donor.amount && <p className="text-maroon text-opacity-80">Amount: ${donor.amount}</p>}
              {donor.date && <p className="text-maroon text-opacity-80">Date: {new Date(donor.date).toLocaleDateString()}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DonorsPage;
