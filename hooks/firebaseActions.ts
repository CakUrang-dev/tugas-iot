//firebaseActions.ts
import { getDatabase, onValue, ref } from 'firebase/database';
import { app } from './firebaseConfig'; // Impor dengan benar

// Mendefinisikan tipe data untuk status
interface StatusData {
  jam: boolean;  // true (macet) atau false (tidak macet)
  lane: string;  // Menandakan lokasi (A, B, C)
}

// Tipe data untuk keseluruhan status
interface AllStatusData {
  A: StatusData | null;
  B: StatusData | null;
  C: StatusData | null;
}

// Fungsi untuk mendengarkan pembaruan data secara real-time pada status A, B, dan C
export function listenForUpdates(setData: React.Dispatch<React.SetStateAction<AllStatusData>>) {
  const databaseRef = getDatabase(app);  // Mendapatkan referensi ke Realtime Database

  // Menentukan path yang ingin didengarkan
  const statusARef = ref(databaseRef, 'smartlantas/status/A');
  const statusBRef = ref(databaseRef, 'smartlantas/status/B');
  const statusCRef = ref(databaseRef, 'smartlantas/status/C');

  // Mendengarkan perubahan data di path 'smartlantas/status/A'
  onValue(statusARef, (snapshot) => {
    const data = snapshot.val();
    if (data) {
      console.log('Data real-time dari Firebase A:', data);
      setData((prevData) => ({
        ...prevData,
        A: {
          jam: data.jam,
          lane: data.lane, // Menandakan lokasi (A, B, C)
        },
      }));
    }
  }, (error) => {
    console.error('Gagal mendengarkan data A:', error);
  });

  // Mendengarkan perubahan data di path 'smartlantas/status/B'
  onValue(statusBRef, (snapshot) => {
    const data = snapshot.val();
    if (data) {
      console.log('Data real-time dari Firebase B:', data);
      setData((prevData) => ({
        ...prevData,
        B: {
          jam: data.jam,
          lane: data.lane, // Menandakan lokasi (A, B, C)
        },
      }));
    }
  }, (error) => {
    console.error('Gagal mendengarkan data B:', error);
  });

  // Mendengarkan perubahan data di path 'smartlantas/status/C'
  onValue(statusCRef, (snapshot) => {
    const data = snapshot.val();
    if (data) {
      console.log('Data real-time dari Firebase C:', data);
      setData((prevData) => ({
        ...prevData,
        C: {
          jam: data.jam,
          lane: data.lane, // Menandakan lokasi (A, B, C)
        },
      }));
    }
  }, (error) => {
    console.error('Gagal mendengarkan data C:', error);
  });
}
