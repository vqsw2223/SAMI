import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Label } from '@/components/ui/label.jsx';
import { mockAttendance, mockStudents, mockClasses } from '@/lib/mockData.js';
import { Calendar, Download, CheckCircle, XCircle, Clock, AlertCircle } from 'lucide-react';

export default function AttendanceManagement() {
  const [selectedClass, setSelectedClass] = useState(1);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  const classStudents = mockStudents.filter(s => s.classId === selectedClass);
  
  const getAttendanceStatus = (studentId) => {
    const attendance = mockAttendance.find(
      a => a.studentId === studentId && a.date === selectedDate
    );
    return attendance?.status || 'not_recorded';
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'present':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'absent':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'late':
        return <Clock className="w-5 h-5 text-orange-500" />;
      case 'excused':
        return <AlertCircle className="w-5 h-5 text-blue-500" />;
      default:
        return <span className="text-gray-400">-</span>;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'present':
        return 'حاضر';
      case 'absent':
        return 'غائب';
      case 'late':
        return 'متأخر';
      case 'excused':
        return 'مستأذن';
      default:
        return 'لم يسجل';
    }
  };

  const calculateStats = () => {
    const present = classStudents.filter(s => getAttendanceStatus(s.id) === 'present').length;
    const absent = classStudents.filter(s => getAttendanceStatus(s.id) === 'absent').length;
    const late = classStudents.filter(s => getAttendanceStatus(s.id) === 'late').length;
    const excused = classStudents.filter(s => getAttendanceStatus(s.id) === 'excused').length;
    
    return { present, absent, late, excused, total: classStudents.length };
  };

  const stats = calculateStats();

  return (
    <div className="space-y-6" dir="rtl">
      <div>
        <h2 className="text-3xl font-bold text-gray-800">إدارة الحضور والغياب</h2>
        <p className="text-gray-600">تسجيل ومتابعة حضور الطلاب</p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>اختر الفصل:</Label>
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(Number(e.target.value))}
                className="w-full p-2 border rounded-md"
              >
                {mockClasses.map(cls => (
                  <option key={cls.id} value={cls.id}>{cls.name}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label>اختر التاريخ:</Label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full p-2 border rounded-md"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-sm text-gray-600">إجمالي الطلاب</p>
            <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-sm text-gray-600">حاضر</p>
            <p className="text-2xl font-bold text-green-600">{stats.present}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-sm text-gray-600">غائب</p>
            <p className="text-2xl font-bold text-red-600">{stats.absent}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-sm text-gray-600">متأخر</p>
            <p className="text-2xl font-bold text-orange-600">{stats.late}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-sm text-gray-600">مستأذن</p>
            <p className="text-2xl font-bold text-blue-600">{stats.excused}</p>
          </CardContent>
        </Card>
      </div>

      {/* Attendance Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-6 h-6" />
              سجل الحضور - {mockClasses.find(c => c.id === selectedClass)?.name}
            </CardTitle>
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              تصدير PDF
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-3 text-right">الرقم المدرسي</th>
                  <th className="p-3 text-right">اسم الطالب</th>
                  <th className="p-3 text-center">الحالة</th>
                  <th className="p-3 text-center">الإجراءات</th>
                </tr>
              </thead>
              <tbody>
                {classStudents.map((student) => {
                  const status = getAttendanceStatus(student.id);
                  return (
                    <tr key={student.id} className="border-b hover:bg-gray-50">
                      <td className="p-3">{student.studentNumber}</td>
                      <td className="p-3 font-semibold">{student.fullName}</td>
                      <td className="p-3">
                        <div className="flex items-center justify-center gap-2">
                          {getStatusIcon(status)}
                          <span>{getStatusText(status)}</span>
                        </div>
                      </td>
                      <td className="p-3">
                        <div className="flex gap-2 justify-center">
                          <Button size="sm" variant="outline" className="text-green-600">
                            حاضر
                          </Button>
                          <Button size="sm" variant="outline" className="text-red-600">
                            غائب
                          </Button>
                          <Button size="sm" variant="outline" className="text-orange-600">
                            متأخر
                          </Button>
                          <Button size="sm" variant="outline" className="text-blue-600">
                            مستأذن
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
