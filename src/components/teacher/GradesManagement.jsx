import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Label } from '@/components/ui/label.jsx';
import { mockStudents, mockGrades } from '@/lib/mockData.js';
import { TrendingUp, Download, Save } from 'lucide-react';

export default function GradesManagement() {
  const [selectedClass, setSelectedClass] = useState(1);
  const [selectedExamType, setSelectedExamType] = useState('midterm');

  const classStudents = mockStudents.filter(s => s.classId === selectedClass);

  const getStudentGrade = (studentId) => {
    const grade = mockGrades.find(
      g => g.studentId === studentId && g.examType === selectedExamType
    );
    return grade?.grade || '';
  };

  const calculateAverage = () => {
    const grades = classStudents
      .map(s => getStudentGrade(s.id))
      .filter(g => g !== '')
      .map(g => Number(g));
    
    if (grades.length === 0) return 0;
    return (grades.reduce((a, b) => a + b, 0) / grades.length).toFixed(2);
  };

  const getGradeColor = (grade) => {
    if (grade >= 90) return 'text-green-600 font-bold';
    if (grade >= 75) return 'text-blue-600 font-bold';
    if (grade >= 60) return 'text-orange-600 font-bold';
    return 'text-red-600 font-bold';
  };

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">إدارة الدرجات</h2>
          <p className="text-gray-600">تسجيل وإدارة درجات الطلاب</p>
        </div>
        <Button className="flex items-center gap-2">
          <Save className="w-5 h-5" />
          حفظ التغييرات
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>اختر الفصل:</Label>
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(Number(e.target.value))}
                className="w-full p-2 border rounded-md"
              >
                <option value={1}>الصف الأول أ</option>
                <option value={2}>الصف الأول ب</option>
                <option value={3}>الصف الثاني أ</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label>نوع الامتحان:</Label>
              <select
                value={selectedExamType}
                onChange={(e) => setSelectedExamType(e.target.value)}
                className="w-full p-2 border rounded-md"
              >
                <option value="midterm">امتحان منتصف الفصل</option>
                <option value="final">الامتحان النهائي</option>
                <option value="quiz">اختبار قصير</option>
                <option value="homework">واجب منزلي</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label>المادة:</Label>
              <select className="w-full p-2 border rounded-md">
                <option>الرياضيات</option>
                <option>اللغة العربية</option>
                <option>العلوم</option>
                <option>الإنجليزية</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-sm text-gray-600">عدد الطلاب</p>
            <p className="text-2xl font-bold text-gray-800">{classStudents.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-sm text-gray-600">المتوسط العام</p>
            <p className="text-2xl font-bold text-blue-600">{calculateAverage()}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-sm text-gray-600">أعلى درجة</p>
            <p className="text-2xl font-bold text-green-600">98</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-sm text-gray-600">أقل درجة</p>
            <p className="text-2xl font-bold text-red-600">65</p>
          </CardContent>
        </Card>
      </div>

      {/* Grades Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-6 h-6" />
              جدول الدرجات
            </CardTitle>
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              تصدير Excel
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
                  <th className="p-3 text-center">الدرجة</th>
                  <th className="p-3 text-center">التقدير</th>
                  <th className="p-3 text-center">ملاحظات</th>
                </tr>
              </thead>
              <tbody>
                {classStudents.map((student) => {
                  const grade = getStudentGrade(student.id);
                  const numGrade = Number(grade);
                  let appreciation = '';
                  if (numGrade >= 90) appreciation = 'ممتاز';
                  else if (numGrade >= 75) appreciation = 'جيد جداً';
                  else if (numGrade >= 60) appreciation = 'جيد';
                  else if (numGrade > 0) appreciation = 'مقبول';

                  return (
                    <tr key={student.id} className="border-b hover:bg-gray-50">
                      <td className="p-3">{student.studentNumber}</td>
                      <td className="p-3 font-semibold">{student.fullName}</td>
                      <td className="p-3 text-center">
                        <Input
                          type="number"
                          min="0"
                          max="100"
                          value={grade}
                          className="w-20 text-center mx-auto"
                          placeholder="0"
                        />
                      </td>
                      <td className="p-3 text-center">
                        <span className={getGradeColor(numGrade)}>
                          {appreciation}
                        </span>
                      </td>
                      <td className="p-3 text-center">
                        <Input
                          type="text"
                          placeholder="أضف ملاحظة"
                          className="w-full"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Grade Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>توزيع الدرجات</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 bg-green-50 rounded text-center">
              <p className="text-sm text-gray-600">ممتاز (90-100)</p>
              <p className="text-2xl font-bold text-green-600">5</p>
            </div>
            <div className="p-4 bg-blue-50 rounded text-center">
              <p className="text-sm text-gray-600">جيد جداً (75-89)</p>
              <p className="text-2xl font-bold text-blue-600">12</p>
            </div>
            <div className="p-4 bg-orange-50 rounded text-center">
              <p className="text-sm text-gray-600">جيد (60-74)</p>
              <p className="text-2xl font-bold text-orange-600">6</p>
            </div>
            <div className="p-4 bg-red-50 rounded text-center">
              <p className="text-sm text-gray-600">مقبول (50-59)</p>
              <p className="text-2xl font-bold text-red-600">2</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
