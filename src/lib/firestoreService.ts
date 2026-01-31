import { db } from "@/config/firebase";
import { collection, query, where, getDocs, addDoc } from "firebase/firestore";

export const getDailyActivities = async () => {
  const activitiesCol = collection(db, 'dailyActivities');
  const activitySnapshot = await getDocs(activitiesCol);
  const activityList = activitySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
  return activityList;
};

export const addActivity = async (activityData: { title: string; description: string; image: string; date: string }) => {
  try {
    await addDoc(collection(db, 'dailyActivities'), activityData);
    return { success: true };
  } catch (e) {
    console.error("Error adding activity: ", e);
    return { success: false, error: e };
  }
};

export const addStudent = async (studentData: { name: string; age: number; grade: string; biography: string }) => {
  try {
    await addDoc(collection(db, 'students'), studentData);
    return { success: true };
  } catch (e) {
    console.error("Error adding student: ", e);
    return { success: false, error: e };
  }
};

export const addExamResult = async (examResultData: { studentId: string; subject: string; score: number }) => {
  try {
    await addDoc(collection(db, 'examResults'), examResultData);
    return { success: true };
  } catch (e) {
    console.error("Error adding exam result: ", e);
    return { success: false, error: e };
  }
};

export const getExamResults = async () => {
  const examResultsCol = collection(db, 'examResults');
  const examResultsSnapshot = await getDocs(examResultsCol);
  const examResultsList = examResultsSnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
  return examResultsList;
};

export const addDonor = async (donorData: { name: string; amount?: number; date?: string }) => {
  try {
    await addDoc(collection(db, 'donors'), donorData);
    return { success: true };
  } catch (e) {
    console.error("Error adding donor: ", e);
    return { success: false, error: e };
  }
};

export const getDonors = async () => {
  const donorsCol = collection(db, 'donors');
  const donorSnapshot = await getDocs(donorsCol);
  const donorList = donorSnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
  return donorList;
};

export const searchStudents = async (searchTerm: string, searchField: 'name' | 'age' | 'grade') => {
  const studentsRef = collection(db, 'students');
  let q;

  if (searchField === 'name') {
    q = query(studentsRef, where('name', '>=', searchTerm), where('name', '<', searchTerm + '\uf8ff'));
  } else if (searchField === 'age') {
    q = query(studentsRef, where('age', '==', parseInt(searchTerm)));
  } else if (searchField === 'grade') {
    q = query(studentsRef, where('grade', '==', searchTerm));
  }

  if (!q) return []; // Should not happen with proper searchField

  const querySnapshot = await getDocs(q);
  const studentList = querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
  return studentList;
};
