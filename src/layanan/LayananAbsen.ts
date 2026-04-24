export interface Student {
  id: string;
  nisn: string;
  nama: string;
  id_kelas: string;
}

export interface Teacher {
  id: string;
  nip: string;
  nama: string;
}

export interface Subject {
  id: string;
  nama: string;
  id_guru: string;
}

export interface Class {
  id: string;
  nama: string;
  tingkat: number;
}

export interface Schedule {
  id: string;
  id_kelas: string;
  id_mapel: string;
  hari: number;
  waktu_mulai: string;
  waktu_selesai: string;
}

export interface AttendanceSession {
  id: string;
  id_jadwal: string;
  tanggal: string;
  status: 'OPEN' | 'CLOSED';
  waktu_dibuka: string;
  waktu_ditutup: string | null;
  is_pengganti?: boolean;
  catatan_pengganti?: string;
  nama_mapel?: string; // Cache for UI
  nama_kelas?: string; // Cache for UI
}

export interface AttendanceRecord {
  id: string;
  id_sesi: string;
  id_siswa: string;
  status: 'HADIR' | 'SAKIT' | 'IZIN' | 'ALPHA' | 'BELUM_ABSEN';
  waktu_masuk: string | null;
  waktu_keluar: string | null;
  metode_masuk: string | null;
  metode_keluar: string | null;
}

const initializeDb = async () => {
  const tables = ['siswa', 'guru', 'mata_pelajaran', 'kelas', 'jadwal', 'sesi_kehadiran', 'data_kehadiran'];
  let initialized = localStorage.getItem('db_initialized_v2');
  if (!initialized) {
    for (const table of tables) {
      try {
        const res = await fetch(`/data/${table}.json`);
        const data = await res.json();
        localStorage.setItem(`db_${table}`, JSON.stringify(data));
      } catch (err) {
        console.error(`Failed to initialize ${table}`);
      }
    }
    localStorage.setItem('db_initialized_v2', 'true');
  }
};

const getTable = <T>(table: string): T[] => {
  return JSON.parse(localStorage.getItem(`db_${table}`) || '[]');
};

const saveTable = <T>(table: string, data: T[]) => {
  localStorage.setItem(`db_${table}`, JSON.stringify(data));
};

export const AbsenService = {
  initializeDb,

  // Get teacher's current schedule (simplification to get the first schedule for demo)
  getCurrentSchedule: async (teacherId: string) => {
    const subjects = getTable<Subject>('mata_pelajaran').filter(s => s.id_guru === teacherId);
    const schedules = getTable<Schedule>('jadwal').filter(sch => subjects.find(s => s.id === sch.id_mapel));
    return schedules[0]; // Just return the first one as a dummy active schedule
  },

  getScheduleDetails: async (scheduleId: string) => {
    const schedule = getTable<Schedule>('jadwal').find(s => s.id === scheduleId);
    if (!schedule) return null;
    const subject = getTable<Subject>('mata_pelajaran').find(s => s.id === schedule.id_mapel);
    const classData = getTable<Class>('kelas').find(c => c.id === schedule.id_kelas);
    return { schedule, subject, classData };
  },

  getSessionForSchedule: async (scheduleId: string, date: string) => {
    return getTable<AttendanceSession>('sesi_kehadiran').find(
      s => s.id_jadwal === scheduleId && s.tanggal === date
    );
  },

  openSession: async (scheduleId: string, isReplacement: boolean, replacementInfo: any) => {
    const date = new Date().toISOString().split('T')[0];
    const details = await AbsenService.getScheduleDetails(scheduleId);
    
    const newSession: AttendanceSession = {
      id: Math.random().toString(36).substring(7),
      id_jadwal: scheduleId,
      tanggal: date,
      status: 'OPEN',
      waktu_dibuka: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB',
      waktu_ditutup: null,
      is_pengganti: isReplacement,
      catatan_pengganti: isReplacement ? replacementInfo.alasan : undefined,
      nama_mapel: isReplacement ? replacementInfo.mapel : details?.subject?.nama,
      nama_kelas: isReplacement ? replacementInfo.kelas : details?.classData?.nama,
    };

    const sessions = getTable<AttendanceSession>('sesi_kehadiran');
    sessions.push(newSession);
    saveTable('sesi_kehadiran', sessions);

    // Initialize attendance records for all students in that class
    const classIdStr = details?.classData?.id; 
    let studentsInClass = getTable<Student>('siswa').filter(s => s.id_kelas === classIdStr);
    
    // If it's a replacement for another class, we'd need that class ID. 
    // In our simplified logic, if it's replacement, we fetch students by the class name chosen.
    if (isReplacement) {
       const chosenClass = getTable<Class>('kelas').find(c => c.nama === replacementInfo.kelas);
       if(chosenClass) {
           studentsInClass = getTable<Student>('siswa').filter(s => s.id_kelas === chosenClass.id);
       }
    }

    const records = getTable<AttendanceRecord>('data_kehadiran');
    studentsInClass.forEach(student => {
      records.push({
        id: Math.random().toString(36).substring(7),
        id_sesi: newSession.id,
        id_siswa: student.id,
        status: 'BELUM_ABSEN',
        waktu_masuk: null,
        waktu_keluar: null,
        metode_masuk: null,
        metode_keluar: null,
      });
    });
    saveTable('data_kehadiran', records);

    return newSession;
  },

  closeSession: async (sessionId: string) => {
    const sessions = getTable<AttendanceSession>('sesi_kehadiran');
    const sessionIndex = sessions.findIndex(s => s.id === sessionId);
    if (sessionIndex > -1) {
      sessions[sessionIndex].status = 'CLOSED';
      sessions[sessionIndex].waktu_ditutup = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB';
      saveTable('sesi_kehadiran', sessions);
    }

    // Auto-finalize attendance records
    const records = getTable<AttendanceRecord>('data_kehadiran');
    let updated = false;
    records.forEach(r => {
      if (r.id_sesi === sessionId) {
        if (r.status === 'BELUM_ABSEN') {
          // If no IN time, auto ALPHA
          if (!r.waktu_masuk) {
            r.status = 'ALPHA';
          } else if (!r.waktu_keluar) {
            // If IN but no OUT, auto OUT DITUTUP GURU
            r.waktu_keluar = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB';
            r.metode_keluar = 'DITUTUP GURU';
            r.status = 'HADIR';
          }
        }
        updated = true;
      }
    });
    if (updated) saveTable('data_kehadiran', records);
  },

  getAttendanceRecords: async (sessionId: string) => {
    const records = getTable<AttendanceRecord>('data_kehadiran').filter(r => r.id_sesi === sessionId);
    const students = getTable<Student>('siswa');
    
    return records.map(r => {
      const student = students.find(s => s.id === r.id_siswa);
      return {
        ...r,
        namaSiswa: student?.nama || 'Unknown',
        nisnSiswa: student?.nisn || 'Unknown',
      };
    });
  },

  updateRecordManual: async (recordId: string, updates: Partial<AttendanceRecord>) => {
    const records = getTable<AttendanceRecord>('data_kehadiran');
    const index = records.findIndex(r => r.id === recordId);
    if (index > -1) {
      records[index] = { ...records[index], ...updates };
      saveTable('data_kehadiran', records);
    }
  },

  simulateRfidTap: async (recordId: string) => {
    const records = getTable<AttendanceRecord>('data_kehadiran');
    const index = records.findIndex(r => r.id === recordId);
    if (index > -1) {
      const r = records[index];
      const now = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB';
      if (!r.waktu_masuk) {
        r.waktu_masuk = now;
        r.metode_masuk = 'RFID';
        r.status = 'HADIR';
      } else if (!r.waktu_keluar) {
        r.waktu_keluar = now;
        r.metode_keluar = 'RFID';
      }
      saveTable('data_kehadiran', records);
    }
  }
};
