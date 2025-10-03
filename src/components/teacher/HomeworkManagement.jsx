import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Label } from '@/components/ui/label.jsx';
import { Plus, FileText, CheckCircle, Clock, XCircle } from 'lucide-react';

export default function HomeworkManagement() {
  const [homeworks, setHomeworks] = useState([
    {
      id: 1,
      title: 'واجب الجبر - الفصل الأول',
      subject: 'الرياضيات',
      class: 'الصف الأول أ',
      dueDate: '2025-10-05',
      totalStudents: 25,
      submitted: 18,
      pending: 7
    },
    {
      id: 2,
      title: 'تحليل نص أدبي',
      subject: 'اللغة العربية',
      class: 'الصف الأول أ',
      dueDate: '2025-10-08',
      totalStudents: 25,
      submitted: 22,
      pending: 3
    },
  ]);
  const [showAddForm, setShowAddForm] = useState(false);

  const submittedHomeworks = [
    {
      id: 1,
      studentName: 'خالد الطالب',
      studentNumber: 'ST001',
      homework: 'واجب الجبر - الفصل الأول',
      submittedDate: '2025-10-02',
      status: 'submitted',
      grade: null
    },
    {
      id: 2,
      studentName: 'عمر الطالب',
      studentNumber: 'ST002',
      homework: 'واجب الجبر - الفصل الأول',
      submittedDate: '2025-10-01',
      status: 'graded',
      grade: 95
    },
  ];

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">إدارة الواجبات</h2>
          <p className="text-gray-600">إنشاء وتصحيح الواجبات المدرسية</p>
        </div>
        <Button onClick={() => setShowAddForm(!showAddForm)} className="flex items-center gap-2">
          <Plus className="w-5 h-5" />
          إضافة واجب جديد
        </Button>
      </div>

      {/* Add Homework Form */}
      {showAddForm && (
        <Card>
          <CardHeader>
            <CardTitle>إضافة واجب جديد</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>عنوان الواجب</Label>
                  <Input placeholder="أدخل عنوان الواجب" />
                </div>
                <div className="space-y-2">
                  <Label>المادة</Label>
                  <select className="w-full p-2 border rounded-md">
                    <option>الرياضيات</option>
                    <option>اللغة العربية</option>
                    <option>العلوم</option>
                    <option>الإنجليزية</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>الفصل</Label>
                  <select className="w-full p-2 border rounded-md">
                    <option>الصف الأول أ</option>
                    <option>الصف الأول ب</option>
                    <option>الصف الثاني أ</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>تاريخ التسليم</Label>
                  <Input type="date" />
                </div>
                <div className="space-y-2">
                  <Label>الدرجة الكاملة</Label>
                  <Input type="number" placeholder="100" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>تعليمات الواجب</Label>
                <textarea
                  className="w-full p-2 border rounded-md"
                  rows="4"
                  placeholder="اكتب تعليمات الواجب بالتفصيل"
                ></textarea>
              </div>
              <div className="space-y-2">
                <Label>رفع ملف مرفق (اختياري)</Label>
                <Input type="file" accept=".pdf,.doc,.docx" />
              </div>
              <div className="flex gap-2">
                <Button type="submit" className="flex-1">إنشاء الواجب</Button>
                <Button type="button" variant="outline" onClick={() => setShowAddForm(false)} className="flex-1">
                  إلغاء
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Homeworks List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {homeworks.map((homework) => (
          <Card key={homework.id}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                {homework.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2 text-sm">
                <p><strong>المادة:</strong> {homework.subject}</p>
                <p><strong>الفصل:</strong> {homework.class}</p>
                <p><strong>تاريخ التسليم:</strong> {homework.dueDate}</p>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-3 bg-blue-50 rounded">
                  <p className="text-xs text-gray-600">إجمالي</p>
                  <p className="text-xl font-bold text-blue-600">{homework.totalStudents}</p>
                </div>
                <div className="p-3 bg-green-50 rounded">
                  <p className="text-xs text-gray-600">تم التسليم</p>
                  <p className="text-xl font-bold text-green-600">{homework.submitted}</p>
                </div>
                <div className="p-3 bg-orange-50 rounded">
                  <p className="text-xs text-gray-600">لم يسلم</p>
                  <p className="text-xl font-bold text-orange-600">{homework.pending}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">عرض التفاصيل</Button>
                <Button variant="outline" size="sm" className="flex-1">تعديل</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Submitted Homeworks */}
      <Card>
        <CardHeader>
          <CardTitle>الواجبات المسلمة - بانتظار التصحيح</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-3 text-right">الطالب</th>
                  <th className="p-3 text-right">الواجب</th>
                  <th className="p-3 text-center">تاريخ التسليم</th>
                  <th className="p-3 text-center">الحالة</th>
                  <th className="p-3 text-center">الدرجة</th>
                  <th className="p-3 text-center">الإجراءات</th>
                </tr>
              </thead>
              <tbody>
                {submittedHomeworks.map((hw) => (
                  <tr key={hw.id} className="border-b hover:bg-gray-50">
                    <td className="p-3">
                      <div>
                        <p className="font-semibold">{hw.studentName}</p>
                        <p className="text-xs text-gray-600">{hw.studentNumber}</p>
                      </div>
                    </td>
                    <td className="p-3">{hw.homework}</td>
                    <td className="p-3 text-center">{hw.submittedDate}</td>
                    <td className="p-3 text-center">
                      {hw.status === 'submitted' ? (
                        <span className="flex items-center justify-center gap-1 text-orange-600">
                          <Clock className="w-4 h-4" />
                          بانتظار التصحيح
                        </span>
                      ) : (
                        <span className="flex items-center justify-center gap-1 text-green-600">
                          <CheckCircle className="w-4 h-4" />
                          تم التصحيح
                        </span>
                      )}
                    </td>
                    <td className="p-3 text-center">
                      {hw.grade ? (
                        <span className="font-bold text-green-600">{hw.grade}/100</span>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </td>
                    <td className="p-3 text-center">
                      <div className="flex gap-2 justify-center">
                        <Button size="sm" variant="outline">عرض</Button>
                        {hw.status === 'submitted' && (
                          <Button size="sm">تصحيح</Button>
                        )}
                      </div>
                    </td>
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
