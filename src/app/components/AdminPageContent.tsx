'use client';

import { useState, useEffect } from 'react';
import { addActivity, addStudent, addExamResult, addDonor, getDonors } from '@/lib/firestoreService.ts';

const AddActivityForm = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  const [date, setDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      await addActivity({ title, description, image, date });
      setMessage('Activity added successfully!');
      setTitle('');
      setDescription('');
      setImage('');
      setDate('');
    } catch (error) {
      setMessage('Failed to add activity.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-8">
      <h2 className="text-2xl font-bold text-maroon mb-4">Upload New Activity</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-maroon text-sm font-bold mb-2">Title:</label>
          <input
            type="text"
            id="title"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="description" className="block text-maroon text-sm font-bold mb-2">Description:</label>
          <textarea
            id="description"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          ></textarea>
        </div>
        <div>
          <label htmlFor="image" className="block text-maroon text-sm font-bold mb-2">Image URL:</label>
          <input
            type="text"
            id="image"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="date" className="block text-maroon text-sm font-bold mb-2">Date:</label>
          <input
            type="date"
            id="date"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
          className="bg-maroon hover:bg-deep-maroon text-golden-yellow font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          disabled={loading}
        >
          {loading ? 'Adding...' : 'Add Activity'}
        </button>
        {message && <p className="mt-4 text-center text-maroon">{message}</p>}
      </form>
    </div>
  );
};

const AddStudentForm = () => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [grade, setGrade] = useState('');
  const [biography, setBiography] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      await addStudent({ name, age: parseInt(age), grade, biography });
      setMessage('Student added successfully!');
      setName('');
      setAge('');
      setGrade('');
      setBiography('');
    } catch (error) {
      setMessage('Failed to add student.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-8">
      <h2 className="text-2xl font-bold text-maroon mb-4">Add Student Info</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="studentName" className="block text-maroon text-sm font-bold mb-2">Name:</label>
          <input
            type="text"
            id="studentName"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="studentAge" className="block text-maroon text-sm font-bold mb-2">Age:</label>
          <input
            type="number"
            id="studentAge"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="studentGrade" className="block text-maroon text-sm font-bold mb-2">Grade:</label>
          <input
            type="text"
            id="studentGrade"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="studentBiography" className="block text-maroon text-sm font-bold mb-2">Biography:</label>
          <textarea
            id="studentBiography"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={biography}
            onChange={(e) => setBiography(e.target.value)}
            required
          ></textarea>
        </div>
        <button
          type="submit"
          className="bg-maroon hover:bg-deep-maroon text-golden-yellow font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          disabled={loading}
        >
          {loading ? 'Adding...' : 'Add Student'}
        </button>
        {message && <p className="mt-4 text-center text-maroon">{message}</p>}
      </form>
    </div>
  );
};

const AddExamResultForm = () => {
  const [studentId, setStudentId] = useState('');
  const [subject, setSubject] = useState('');
  const [score, setScore] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      await addExamResult({ studentId, subject, score: parseFloat(score) });
      setMessage('Exam result added successfully!');
      setStudentId('');
      setSubject('');
      setScore('');
    } catch (error) {
      setMessage('Failed to add exam result.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-8">
      <h2 className="text-2xl font-bold text-maroon mb-4">Input Exam Result</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="studentId" className="block text-maroon text-sm font-bold mb-2">Student ID:</label>
          <input
            type="text"
            id="studentId"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="subject" className="block text-maroon text-sm font-bold mb-2">Subject:</label>
          <input
            type="text"
            id="subject"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="score" className="block text-maroon text-sm font-bold mb-2">Score:</label>
          <input
            type="number"
            id="score"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={score}
            onChange={(e) => setScore(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
          className="bg-maroon hover:bg-deep-maroon text-golden-yellow font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          disabled={loading}
        >
          {loading ? 'Adding...' : 'Add Result'}
        </button>
        {message && <p className="mt-4 text-center text-maroon">{message}</p>}
      </form>
    </div>
  );
};

const DonorListForm = () => {
  const [donorName, setDonorName] = useState('');
  const [donors, setDonors] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    fetchDonors();
  }, []);

  const fetchDonors = async () => {
    setLoading(true);
    try {
      const data = await getDonors();
      setDonors(data);
    } catch (error) {
      console.error("Error fetching donors: ", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      await addDonor({ name: donorName });
      setMessage('Donor added successfully!');
      setDonorName('');
      fetchDonors(); // Refresh the list
    } catch (error) {
      setMessage('Failed to add donor.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-8">
      <h2 className="text-2xl font-bold text-maroon mb-4">Manage Donors</h2>
      <form onSubmit={handleSubmit} className="space-y-4 mb-8">
        <div>
          <label htmlFor="donorName" className="block text-maroon text-sm font-bold mb-2">Donor Name:</label>
          <input
            type="text"
            id="donorName"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
            value={donorName}
            onChange={(e) => setDonorName(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
          className="bg-maroon hover:bg-deep-maroon text-golden-yellow font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          disabled={loading}
        >
          {loading ? 'Adding...' : 'Add Donor'}
        </button>
        {message && <p className="mt-4 text-center text-maroon">{message}</p>}
      </form>

      <h3 className="text-xl font-bold text-maroon mb-4">Donor List</h3>
      {loading && <p>Loading donors...</p>}
      {!loading && donors.length === 0 && <p>No donors added yet.</p>}
      {!loading && donors.length > 0 && (
        <ul className="list-disc pl-5 text-maroon">
          {donors.map((donor) => (
            <li key={donor.id} className="mb-2">
              {donor.name}
              {donor.amount && ` - $${donor.amount}`}
              {donor.date && ` (${new Date(donor.date).toLocaleDateString()})`}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const AdminPageContent = () => {
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('activities'); // New state for active tab

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple hardcoded password for now
    if (password === 'admin123') {
      setIsAuthenticated(true);
    } else {
      alert('Incorrect password');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
        <form onSubmit={handleLogin} className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-md w-full max-w-sm">
          <h2 className="text-2xl font-bold text-center text-maroon mb-6">Admin Login</h2>
          <div className="mb-4">
            <label htmlFor="password" className="block text-maroon text-sm font-bold mb-2">Password:</label>
            <input
              type="password"
              id="password"
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="flex items-center justify-center">
            <button
              type="submit"
              className="bg-maroon hover:bg-deep-maroon text-golden-yellow font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            >
              Login
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-maroon mb-8">Admin Dashboard</h1>

      {/* Tabs for navigation */}
      <div className="flex border-b border-gray-200 dark:border-gray-700 mb-8">
        <button
          className={`py-2 px-4 text-lg font-medium ${activeTab === 'activities' ? 'border-b-2 border-maroon text-maroon' : 'text-gray-500 hover:text-gray-700'}`}
          onClick={() => setActiveTab('activities')}
        >
          Activities
        </button>
        <button
          className={`ml-4 py-2 px-4 text-lg font-medium ${activeTab === 'students' ? 'border-b-2 border-maroon text-maroon' : 'text-gray-500 hover:text-gray-700'}`}
          onClick={() => setActiveTab('students')}
        >
          Students
        </button>
        <button
          className={`ml-4 py-2 px-4 text-lg font-medium ${activeTab === 'donors' ? 'border-b-2 border-maroon text-maroon' : 'text-gray-500 hover:text-gray-700'}`}
          onClick={() => setActiveTab('donors')}
        >
          Donors
        </button>
        <button
          className={`ml-4 py-2 px-4 text-lg font-medium ${activeTab === 'exams' ? 'border-b-2 border-maroon text-maroon' : 'text-gray-500 hover:text-gray-700'}`}
          onClick={() => setActiveTab('exams')}
        >
          Exams
        </button>
      </div>

      {/* Conditionally render forms based on active tab */}
      <div>
        {activeTab === 'activities' && <AddActivityForm />}
        {activeTab === 'students' && <AddStudentForm />}
        {activeTab === 'donors' && <DonorListForm />}
        {activeTab === 'exams' && <AddExamResultForm />}
      </div>
    </div>
  );
};

export default AdminPageContent;
