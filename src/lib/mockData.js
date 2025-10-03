// Mock Data للنظام المدرسي

export const mockUsers = [
  {
    id: 1,
    username: 'admin',
    password: 'admin123',
    role: 'admin',
    fullName: 'أحمد المدير',
    email: 'admin@connect-school.com'
  },
  {
    id: 2,
    username: 'teacher1',
    password: 'teacher123',
    role: 'teacher',
    fullName: 'محمد المعلم',
    email: 'teacher1@connect-school.com',
    specialization: 'الرياضيات'
  },
  {
    id: 3,
    username: 'student1',
    password: 'student123',
    role: 'student',
    fullName: 'خالد الطالب',
    email: 'student1@connect-school.com',
    studentNumber: 'ST001',
    classId: 1
  },
  {
    id: 4,
    username: 'parent1',
    password: 'parent123',
    role: 'parent',
    fullName: 'عبدالله ولي الأمر',
    email: 'parent1@connect-school.com',
    children: [3]
  }
];

export const mockClasses = [
  { id: 1, name: 'الصف الأول أ', gradeLevel: 1 },
  { id: 2, name: 'الصف الأول ب', gradeLevel: 1 },
  { id: 3, name: 'الصف الثاني أ', gradeLevel: 2 },
];

export const mockSubjects = [
  { id: 1, name: 'الرياضيات' },
  { id: 2, name: 'اللغة العربية' },
  { id: 3, name: 'العلوم' },
  { id: 4, name: 'التربية الإسلامية' },
  { id: 5, name: 'اللغة الإنجليزية' },
];

export const mockStudents = [
  {
    id: 1,
    fullName: 'خالد الطالب',
    studentNumber: 'ST001',
    classId: 1,
    dateOfBirth: '2015-05-10',
    gender: 'male',
    parentId: 1
  },
  {
    id: 2,
    fullName: 'عمر الطالب',
    studentNumber: 'ST002',
    classId: 1,
    dateOfBirth: '2015-03-15',
    gender: 'male',
    parentId: 2
  },
  {
    id: 3,
    fullName: 'فاطمة الطالبة',
    studentNumber: 'ST003',
    classId: 2,
    dateOfBirth: '2015-07-20',
    gender: 'female',
    parentId: 3
  },
];

export const mockTeachers = [
  {
    id: 1,
    fullName: 'محمد المعلم',
    specialization: 'الرياضيات',
    phoneNumber: '0501234567'
  },
  {
    id: 2,
    fullName: 'أحمد المعلم',
    specialization: 'اللغة العربية',
    phoneNumber: '0501234568'
  },
];

export const mockSchedules = [
  {
    id: 1,
    classId: 1,
    subjectId: 1,
    teacherId: 1,
    dayOfWeek: 'Sunday',
    startTime: '08:00',
    endTime: '09:00'
  },
  {
    id: 2,
    classId: 1,
    subjectId: 2,
    teacherId: 2,
    dayOfWeek: 'Sunday',
    startTime: '09:00',
    endTime: '10:00'
  },
];

export const mockGrades = [
  {
    id: 1,
    studentId: 1,
    subjectId: 1,
    score: 85,
    maxScore: 100,
    gradeType: 'امتحان نهائي',
    recordedAt: '2024-12-15'
  },
  {
    id: 2,
    studentId: 1,
    subjectId: 2,
    score: 90,
    maxScore: 100,
    gradeType: 'واجب',
    recordedAt: '2024-12-10'
  },
];

export const mockAttendance = [
  {
    id: 1,
    studentId: 1,
    classId: 1,
    date: '2024-12-20',
    status: 'present'
  },
  {
    id: 2,
    studentId: 2,
    classId: 1,
    date: '2024-12-20',
    status: 'absent'
  },
];

export const mockIncidents = [
  {
    id: 1,
    studentId: 2,
    reportedBy: 1,
    incidentDate: '2024-12-18',
    description: 'تأخر عن الحصة',
    severity: 'low',
    actionTaken: 'تنبيه شفهي',
    notifiedParent: true
  },
];

export const mockAssignments = [
  {
    id: 1,
    subjectId: 1,
    teacherId: 1,
    title: 'واجب الجبر',
    description: 'حل التمارين من 1 إلى 10',
    dueDate: '2024-12-25',
    createdAt: '2024-12-20'
  },
];

export const mockSubmissions = [
  {
    id: 1,
    assignmentId: 1,
    studentId: 1,
    submissionDate: '2024-12-24',
    grade: 90,
    feedback: 'عمل ممتاز'
  },
];

export const mockAnnouncements = [
  {
    id: 1,
    title: 'إجازة نصف العام',
    content: 'تبدأ إجازة نصف العام الدراسي يوم 25 ديسمبر',
    publishedBy: 1,
    publishedAt: '2024-12-15',
    targetRole: 'all'
  },
  {
    id: 2,
    title: 'رحلة مدرسية',
    content: 'رحلة ترفيهية للطلاب يوم الخميس القادم',
    publishedBy: 1,
    publishedAt: '2024-12-18',
    targetRole: 'student'
  },
];

export const mockForumPosts = [
  {
    id: 1,
    userId: 3,
    title: 'سؤال عن درس الجبر',
    content: 'لم أفهم الجزء الخاص بالمعادلات التربيعية',
    category: 'الرياضيات',
    createdAt: '2024-12-19',
    isApproved: true
  },
];

export const mockForumComments = [
  {
    id: 1,
    postId: 1,
    userId: 2,
    content: 'يمكنك مراجعة الدرس في الكتاب صفحة 45',
    createdAt: '2024-12-19'
  },
];

export const mockBadges = [
  { id: 1, name: 'مبتدئ', description: 'أول مشاركة في المنتدى', minPointsRequired: 0 },
  { id: 2, name: 'نشيط', description: '10 مشاركات', minPointsRequired: 100 },
  { id: 3, name: 'خبير', description: '50 مشاركة', minPointsRequired: 500 },
];

export const mockNotifications = [
  {
    id: 1,
    userId: 3,
    message: 'تم رفع واجب جديد في مادة الرياضيات',
    link: '/student/assignments',
    isRead: false,
    createdAt: '2024-12-20'
  },
  {
    id: 2,
    userId: 4,
    message: 'تم تسجيل غياب لابنك خالد',
    link: '/parent/attendance',
    isRead: false,
    createdAt: '2024-12-20'
  },
];
