'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { getDailyActivities } from '@/lib/firestoreService.ts';

const ActivitiesPage = () => {
  const [activities, setActivities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const data = await getDailyActivities();
        setActivities(data);
      } catch (err) {
        setError('Failed to fetch activities.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
  }, []);

  if (loading) return <div className="text-center py-16">Loading activities...</div>;
  if (error) return <div className="text-center py-16 text-red-600">Error: {error}</div>;
  if (activities.length === 0) return <div className="text-center py-16">No activities available.</div>;

  return (
    <section className="py-16 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center text-maroon mb-12">All Activities</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((activity) => (
            <div key={activity.id} className="bg-golden-yellow rounded-lg shadow-lg overflow-hidden">
              <div className="relative h-48 w-full">
                <Image
                  src={activity.image || '/placeholder-activity.jpg'}
                  alt={activity.title || 'Activity Image'}
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-maroon mb-2">{activity.title}</h3>
                <p className="text-maroon text-opacity-80">{activity.date}</p>
                <p className="text-maroon text-opacity-80 mt-2">{activity.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ActivitiesPage;
