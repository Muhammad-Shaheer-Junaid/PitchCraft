import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  deleteDoc,
  query,
  where,
  orderBy
} from 'firebase/firestore';
import { db } from './config';

export const savePitch = async (pitchData) => {
  try {
    const docRef = await addDoc(collection(db, 'pitches'), {
      ...pitchData,
      createdAt: new Date(),
    });
    return docRef.id;
  } catch (error) {
    console.error('Error saving pitch:', error);
    throw error;
  }
};

export const getUserPitches = async (userId) => {
  try {
    const q = query(
      collection(db, 'pitches'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error fetching pitches:', error);
    throw error;
  }
};

export const deletePitch = async (pitchId) => {
  try {
    await deleteDoc(doc(db, 'pitches', pitchId));
  } catch (error) {
    console.error('Error deleting pitch:', error);
    throw error;
  }
};

