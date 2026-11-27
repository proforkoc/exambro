import { useState } from 'react';
import { TeacherLogin } from './components/TeacherLogin';
import { TeacherDashboard } from './components/TeacherDashboard';
import { StudentExamPortal } from './components/StudentExamPortal';
import type { TeacherProfile } from './types';

export default function App() {
  const [mode, setMode] = useState<'teacher' | 'student'>(() =>
    window.location.hash === '#exam' ? 'student' : 'teacher'
  );
  // Keep teacher auth token strictly in React memory (never localStorage/sessionStorage)
  const [teacherToken, setTeacherToken] = useState<string | null>(null);
  const [teacherProfile, setTeacherProfile] = useState<TeacherProfile | null>(null);

  function openStudentPortal() {
    window.location.hash = '#exam';
    setMode('student');
  }

  function openTeacherPortal() {
    window.location.hash = '';
    setMode('teacher');
  }

  if (mode === 'student') {
    return <StudentExamPortal onBackToTeacher={openTeacherPortal} />;
  }

  if (!teacherToken || !teacherProfile) {
    return (
      <TeacherLogin
        onSuccess={(token, profile) => {
          setTeacherToken(token);
          setTeacherProfile(profile);
        }}
        onOpenStudentPortal={openStudentPortal}
      />
    );
  }

  return (
    <TeacherDashboard
      token={teacherToken}
      teacher={teacherProfile}
      onLogout={() => {
        setTeacherToken(null);
        setTeacherProfile(null);
      }}
      onOpenStudentPortal={openStudentPortal}
    />
  );
}
