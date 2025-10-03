import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Label } from '@/components/ui/label.jsx';
import { mockSchedules, mockClasses, mockSubjects, mockTeachers } from '@/lib/mockData.js';
import { Plus, Calendar, Download } from 'lucide-react';

export default function SchedulesManagement() {
  const [selectedClass, setSelectedClass] = useState(1);
  const [showAddForm, setShowAddForm] = useState(false);

  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'];
  const daysArabic = {
    'Sunday': 'الأحد',
    'Monday': 'الاثنين',
    'Tuesday': 'الثلاثاء',
    'Wednesday': 'الأربعاء',
    'Thursday': 'الخميس'
  };

  const classSchedules = mockSchedules.filter(s => s.classId === selectedClass);

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">إدارة الجداول الدراسية</h2>
          <p className="text-gray-600">إنشاء وتعديل جداول الحصص</p>
        </div>
        <Button onClick={() => setShowAddForm(!showAddForm)} className="flex items-center gap-2">
          <Plus className="w-5 h-5" />
          إضافة حصة
        </Button>
      </div>

      {/* Class Selector */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <Label>اختر الفصل:</Label>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(Number(e.target.value))}
              className="p-2 border rounded-md"
            >
              {mockClasses.map(cls => (
                <option key={cls.id} value={cls.id}>{cls.name}</option>
              ))}
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Add Schedule Form */}
      {showAddForm && (
        <Card>
          <CardHeader>
            <CardTitle>إضافة حصة جديدة</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>المادة</Label>
                <select className="w-full p-2 border rounded-md">
                  {mockSubjects.map(subject => (
                    <option key={subject.id} value={subject.id}>{subject.name}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label>المعلم</Label>
                <select className="w-full p-2 border rounded-md">
                  {mockTeachers.map(teacher => (
                    <option key={teacher.id} value={teacher.id}>{teacher.fullName}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label>اليوم</Label>
                <select className="w-full p-2 border rounded-md">
                  {days.map(day => (
                    <option key={day} value={day}>{daysArabic[day]}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label>وقت البدء</Label>
                <Input type="time" />
              </div>
              <div className="space-y-2">
                <Label>وقت الانتهاء</Label>
                <Input type="time" />
              </div>
              <div className="space-y-2 md:col-span-2 flex gap-2">
                <Button type="submit" className="flex-1">حفظ</Button>
                <Button type="button" variant="outline" onClick={() => setShowAddForm(false)} className="flex-1">
                  إلغاء
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Schedule Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-6 h-6" />
              جدول {mockClasses.find(c => c.id === selectedClass)?.name}
            </CardTitle>
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              طباعة PDF
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  <th className="p-3 border text-right">الوقت</th>
                  {days.map(day => (
                    <th key={day} className="p-3 border text-center">{daysArabic[day]}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {['08:00-09:00', '09:00-10:00', '10:00-11:00', '11:00-12:00'].map((time, index) => (
                  <tr key={index}>
                    <td className="p-3 border font-semibold bg-gray-50">{time}</td>
                    {days.map(day => {
                      const schedule = classSchedules.find(s => 
                        s.dayOfWeek === day && s.startTime === time.split('-')[0]
                      );
                      const subject = mockSubjects.find(s => s.id === schedule?.subjectId);
                      const teacher = mockTeachers.find(t => t.id === schedule?.teacherId);
                      
                      return (
                        <td key={day} className="p-3 border text-center">
                          {schedule ? (
                            <div className="bg-blue-50 p-2 rounded">
                              <p className="font-semibold text-blue-800">{subject?.name}</p>
                              <p className="text-xs text-gray-600">{teacher?.fullName}</p>
                            </div>
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
