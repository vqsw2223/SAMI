import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Button } from '@/components/ui/button.jsx';
import logo from '../assets/logo.jpeg';
import { LogOut, Bell, Users, BookOpen, Calendar, FileText, MessageSquare, TrendingUp, Home as HomeIcon, AlertTriangle } from 'lucide-react';

// Import admin components
import StudentsManagement from './admin/StudentsManagement.jsx';
import TeachersManagement from './admin/TeachersManagement.jsx';
import SchedulesManagement from './admin/SchedulesManagement.jsx';
import AttendanceManagement from './admin/AttendanceManagement.jsx';
import IncidentsManagement from './admin/IncidentsManagement.jsx';
import ReportsManagement from './admin/ReportsManagement.jsx';

// Import teacher components
import LessonsManagement from './teacher/LessonsManagement.jsx';
import HomeworkManagement from './teacher/HomeworkManagement.jsx';
import GradesManagement from './teacher/GradesManagement.jsx';

// Import shared components
import Forum from './Forum.jsx';
import Announcements from './Announcements.jsx';

export default function Home({ user, onLogout }) {
  const [currentView, setCurrentView] = useState('dashboard');

  const renderContent = () => {
    // Shared views
    if (currentView === 'forum') {
      return <Forum user={user} />;
    }
    if (currentView === 'announcements') {
      return <Announcements user={user} />;
    }

    if (user.role === 'admin') {
      switch (currentView) {
        case 'students':
          return <StudentsManagement />;
        case 'teachers':
          return <TeachersManagement />;
        case 'schedules':
          return <SchedulesManagement />;
        case 'attendance':
          return <AttendanceManagement />;
        case 'incidents':
          return <IncidentsManagement />;
        case 'reports':
          return <ReportsManagement />;
        case 'dashboard':
        default:
          return <AdminDashboard onNavigate={setCurrentView} />;
      }
    } else if (user.role === 'teacher') {
      switch (currentView) {
        case 'lessons':
          return <LessonsManagement />;
        case 'homework':
          return <HomeworkManagement />;
        case 'grades':
          return <GradesManagement />;
        case 'dashboard':
        default:
          return <TeacherDashboard onNavigate={setCurrentView} />;
      }
    } else if (user.role === 'student') {
      return <StudentDashboard onNavigate={setCurrentView} />;
    } else if (user.role === 'parent') {
      return <ParentDashboard onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-orange-50 relative overflow-hidden" dir="rtl">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-blue-200/20 rounded-full -top-48 -right-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-green-200/20 rounded-full -bottom-48 -left-48 animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      {/* Header */}
      <header className="bg-white/95 backdrop-blur-md shadow-lg border-b-4 border-b-blue-500 sticky top-0 z-50 animate-in slide-in-from-top duration-500">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4 animate-in slide-in-from-right duration-700">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-green-500 rounded-full blur-md opacity-40 group-hover:opacity-60 transition-opacity duration-300"></div>
              <img 
                src={logo} 
                alt="مدرسة كونيكت" 
                className="w-16 h-16 object-contain rounded-full relative transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300" 
              />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">مدرسة كونيكت</h1>
              <p className="text-sm text-gray-600">نظام إدارة مدرسي متكامل</p>
            </div>
          </div>
          <div className="flex items-center gap-4 animate-in slide-in-from-left duration-700">
            <Button 
              variant="ghost" 
              size="icon" 
              className="relative transition-all duration-300 hover:scale-110 hover:bg-blue-100"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full animate-ping"></span>
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
            </Button>
            <div className="text-right">
              <p className="font-semibold text-gray-800">{user.fullName}</p>
              <p className="text-sm text-gray-600">
                {user.role === 'admin' && 'مدير النظام'}
                {user.role === 'teacher' && 'معلم'}
                {user.role === 'student' && 'طالب'}
                {user.role === 'parent' && 'ولي أمر'}
              </p>
            </div>
            <Button 
              onClick={onLogout} 
              variant="destructive" 
              size="sm" 
              className="flex items-center gap-2 transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              <LogOut className="w-4 h-4" />
              تسجيل الخروج
            </Button>
          </div>
        </div>
      </header>

      {/* Navigation for Admin */}
      {user.role === 'admin' && (
        <nav className="bg-white/95 backdrop-blur-md border-b shadow-md sticky top-[88px] z-40 animate-in slide-in-from-top duration-700">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-2 overflow-x-auto py-2 scrollbar-thin scrollbar-thumb-blue-500 scrollbar-track-gray-200">
              <Button
                variant={currentView === 'dashboard' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setCurrentView('dashboard')}
                className="flex items-center gap-2 whitespace-nowrap transition-all duration-300 hover:scale-105 hover:shadow-md"
              >
                <HomeIcon className="w-4 h-4" />
                الرئيسية
              </Button>
              <Button
                variant={currentView === 'students' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setCurrentView('students')}
                className="flex items-center gap-2 whitespace-nowrap transition-all duration-300 hover:scale-105 hover:shadow-md"
              >
                <Users className="w-4 h-4" />
                الطلاب
              </Button>
              <Button
                variant={currentView === 'teachers' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setCurrentView('teachers')}
                className="flex items-center gap-2 whitespace-nowrap transition-all duration-300 hover:scale-105 hover:shadow-md"
              >
                <Users className="w-4 h-4" />
                المعلمين
              </Button>
              <Button
                variant={currentView === 'schedules' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setCurrentView('schedules')}
                className="flex items-center gap-2 whitespace-nowrap transition-all duration-300 hover:scale-105 hover:shadow-md"
              >
                <Calendar className="w-4 h-4" />
                الجداول
              </Button>
              <Button
                variant={currentView === 'attendance' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setCurrentView('attendance')}
                className="flex items-center gap-2 whitespace-nowrap transition-all duration-300 hover:scale-105 hover:shadow-md"
              >
                <TrendingUp className="w-4 h-4" />
                الحضور
              </Button>
              <Button
                variant={currentView === 'incidents' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setCurrentView('incidents')}
                className="flex items-center gap-2 whitespace-nowrap transition-all duration-300 hover:scale-105 hover:shadow-md"
              >
                <AlertTriangle className="w-4 h-4" />
                المخالفات
              </Button>
              <Button
                variant={currentView === 'reports' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setCurrentView('reports')}
                className="flex items-center gap-2 whitespace-nowrap transition-all duration-300 hover:scale-105 hover:shadow-md"
              >
                <FileText className="w-4 h-4" />
                التقارير
              </Button>
              <Button
                variant={currentView === 'announcements' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setCurrentView('announcements')}
                className="flex items-center gap-2 whitespace-nowrap transition-all duration-300 hover:scale-105 hover:shadow-md"
              >
                <Bell className="w-4 h-4" />
                الإعلانات
              </Button>
              <Button
                variant={currentView === 'forum' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setCurrentView('forum')}
                className="flex items-center gap-2 whitespace-nowrap transition-all duration-300 hover:scale-105 hover:shadow-md"
              >
                <MessageSquare className="w-4 h-4" />
                المنتدى
              </Button>
            </div>
          </div>
        </nav>
      )}

      {/* Navigation for Teacher */}
      {user.role === 'teacher' && (
        <nav className="bg-white/95 backdrop-blur-md border-b shadow-md sticky top-[88px] z-40 animate-in slide-in-from-top duration-700">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-2 overflow-x-auto py-2 scrollbar-thin scrollbar-thumb-green-500 scrollbar-track-gray-200">
              <Button
                variant={currentView === 'dashboard' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setCurrentView('dashboard')}
                className="flex items-center gap-2 whitespace-nowrap transition-all duration-300 hover:scale-105 hover:shadow-md"
              >
                <HomeIcon className="w-4 h-4" />
                الرئيسية
              </Button>
              <Button
                variant={currentView === 'lessons' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setCurrentView('lessons')}
                className="flex items-center gap-2 whitespace-nowrap transition-all duration-300 hover:scale-105 hover:shadow-md"
              >
                <BookOpen className="w-4 h-4" />
                الدروس
              </Button>
              <Button
                variant={currentView === 'homework' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setCurrentView('homework')}
                className="flex items-center gap-2 whitespace-nowrap transition-all duration-300 hover:scale-105 hover:shadow-md"
              >
                <FileText className="w-4 h-4" />
                الواجبات
              </Button>
              <Button
                variant={currentView === 'grades' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setCurrentView('grades')}
                className="flex items-center gap-2 whitespace-nowrap transition-all duration-300 hover:scale-105 hover:shadow-md"
              >
                <TrendingUp className="w-4 h-4" />
                الدرجات
              </Button>
              <Button
                variant={currentView === 'attendance' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setCurrentView('attendance')}
                className="flex items-center gap-2 whitespace-nowrap transition-all duration-300 hover:scale-105 hover:shadow-md"
              >
                <Users className="w-4 h-4" />
                الحضور
              </Button>
              <Button
                variant={currentView === 'schedule' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setCurrentView('schedule')}
                className="flex items-center gap-2 whitespace-nowrap transition-all duration-300 hover:scale-105 hover:shadow-md"
              >
                <Calendar className="w-4 h-4" />
                الجدول
              </Button>
              <Button
                variant={currentView === 'announcements' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setCurrentView('announcements')}
                className="flex items-center gap-2 whitespace-nowrap transition-all duration-300 hover:scale-105 hover:shadow-md"
              >
                <Bell className="w-4 h-4" />
                الإعلانات
              </Button>
              <Button
                variant={currentView === 'forum' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setCurrentView('forum')}
                className="flex items-center gap-2 whitespace-nowrap transition-all duration-300 hover:scale-105 hover:shadow-md"
              >
                <MessageSquare className="w-4 h-4" />
                المنتدى
              </Button>
            </div>
          </div>
        </nav>
      )}

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 relative z-10 animate-in fade-in slide-in-from-bottom duration-700">
        {renderContent()}
      </main>
    </div>
  );
}

function AdminDashboard({ onNavigate }) {
  const stats = [
    { title: 'عدد الطلاب', value: '250', icon: Users, color: 'bg-blue-500' },
    { title: 'عدد المعلمين', value: '45', icon: Users, color: 'bg-green-500' },
    { title: 'عدد الفصول', value: '12', icon: BookOpen, color: 'bg-orange-500' },
    { title: 'الحضور اليوم', value: '95%', icon: TrendingUp, color: 'bg-purple-500' },
  ];

  const quickActions = [
    { title: 'إدارة الطلاب', description: 'إضافة وتعديل بيانات الطلاب', icon: Users, action: 'students' },
    { title: 'إدارة المعلمين', description: 'إضافة وتعديل بيانات المعلمين', icon: Users, action: 'teachers' },
    { title: 'الجداول الدراسية', description: 'إنشاء وتعديل الجداول', icon: Calendar, action: 'schedules' },
    { title: 'التقارير', description: 'عرض وطباعة التقارير', icon: FileText, action: 'reports' },
    { title: 'الحضور والغياب', description: 'متابعة حضور الطلاب', icon: TrendingUp, action: 'attendance' },
    { title: 'المخالفات السلوكية', description: 'تسجيل ومتابعة المخالفات', icon: AlertTriangle, action: 'incidents' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">لوحة تحكم الإدارة</h2>
        <p className="text-gray-600">مرحباً بك في نظام إدارة مدرسة كونيكت</p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-4 rounded-full`}>
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-2xl font-bold text-gray-800 mb-4">الإجراءات السريعة</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickActions.map((action, index) => (
            <Card
              key={index}
              className="hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer"
              onClick={() => onNavigate(action.action)}
            >
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <action.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <CardTitle className="text-lg">{action.title}</CardTitle>
                </div>
                <CardDescription>{action.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

function TeacherDashboard({ onNavigate }) {
  const stats = [
    { title: 'عدد الفصول', value: '3', icon: BookOpen, color: 'bg-blue-500' },
    { title: 'عدد الطلاب', value: '75', icon: Users, color: 'bg-green-500' },
    { title: 'الواجبات النشطة', value: '5', icon: FileText, color: 'bg-orange-500' },
    { title: 'الحصص اليوم', value: '4', icon: Calendar, color: 'bg-purple-500' },
  ];

  const quickActions = [
    { title: 'رفع الدروس', description: 'رفع المواد التعليمية', icon: BookOpen, action: 'lessons' },
    { title: 'الواجبات', description: 'إنشاء وتصحيح الواجبات', icon: FileText, action: 'homework' },
    { title: 'الدرجات', description: 'تسجيل درجات الطلاب', icon: TrendingUp, action: 'grades' },
    { title: 'الحضور', description: 'تسجيل حضور الطلاب', icon: Users, action: 'attendance' },
    { title: 'المنتدى', description: 'الإشراف على المنتدى', icon: MessageSquare, action: 'forum' },
    { title: 'الجدول', description: 'عرض جدول الحصص', icon: Calendar, action: 'schedule' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">لوحة تحكم المعلم</h2>
        <p className="text-gray-600">إدارة الفصول والمواد الدراسية</p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-4 rounded-full`}>
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-2xl font-bold text-gray-800 mb-4">الإجراءات السريعة</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickActions.map((action, index) => (
            <Card
              key={index}
              className="hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer"
              onClick={() => onNavigate(action.action)}
            >
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-3 rounded-full">
                    <action.icon className="w-6 h-6 text-green-600" />
                  </div>
                  <CardTitle className="text-lg">{action.title}</CardTitle>
                </div>
                <CardDescription>{action.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

function StudentDashboard({ onNavigate }) {
  const quickActions = [
    { title: 'الجدول الدراسي', description: 'عرض جدول الحصص', icon: Calendar, action: 'schedule' },
    { title: 'الواجبات', description: 'عرض ورفع الواجبات', icon: FileText, action: 'homework' },
    { title: 'الدرجات', description: 'عرض الدرجات والتقارير', icon: TrendingUp, action: 'grades' },
    { title: 'المنتدى', description: 'المشاركة في المنتدى', icon: MessageSquare, action: 'forum' },
    { title: 'الإعلانات', description: 'عرض الإعلانات المدرسية', icon: Bell, action: 'announcements' },
    { title: 'الامتحانات', description: 'عرض مواعيد الامتحانات', icon: BookOpen, action: 'exams' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">لوحة تحكم الطالب</h2>
        <p className="text-gray-600">متابعة الدراسة والواجبات</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {quickActions.map((action, index) => (
          <Card
            key={index}
            className="hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer"
            onClick={() => onNavigate(action.action)}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="bg-orange-100 p-3 rounded-full">
                  <action.icon className="w-6 h-6 text-orange-600" />
                </div>
                <CardTitle className="text-lg">{action.title}</CardTitle>
              </div>
              <CardDescription>{action.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}

function ParentDashboard({ onNavigate }) {
  const quickActions = [
    { title: 'متابعة الأبناء', description: 'عرض بيانات الأبناء', icon: Users, action: 'children' },
    { title: 'الدرجات', description: 'عرض درجات الأبناء', icon: TrendingUp, action: 'grades' },
    { title: 'الحضور', description: 'متابعة حضور الأبناء', icon: Calendar, action: 'attendance' },
    { title: 'السلوك', description: 'متابعة السلوك والمخالفات', icon: FileText, action: 'behavior' },
    { title: 'الإعلانات', description: 'عرض الإعلانات المدرسية', icon: Bell, action: 'announcements' },
    { title: 'التواصل', description: 'التواصل مع المعلمين', icon: MessageSquare, action: 'messages' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">لوحة تحكم ولي الأمر</h2>
        <p className="text-gray-600">متابعة مستوى الأبناء الدراسي</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {quickActions.map((action, index) => (
          <Card
            key={index}
            className="hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer"
            onClick={() => onNavigate(action.action)}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="bg-purple-100 p-3 rounded-full">
                  <action.icon className="w-6 h-6 text-purple-600" />
                </div>
                <CardTitle className="text-lg">{action.title}</CardTitle>
              </div>
              <CardDescription>{action.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
