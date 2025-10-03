import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Label } from '@/components/ui/label.jsx';
import { Plus, BookOpen, Download, Upload, FileText } from 'lucide-react';

export default function LessonsManagement() {
  const [lessons, setLessons] = useState([
    {
      id: 1,
      title: 'مقدمة في الجبر',
      subject: 'الرياضيات',
      class: 'الصف الأول أ',
      date: '2025-10-01',
      fileType: 'PDF',
      downloads: 45
    },
    {
      id: 2,
      title: 'قواعد النحو',
      subject: 'اللغة العربية',
      class: 'الصف الأول أ',
      date: '2025-09-28',
      fileType: 'PDF',
      downloads: 38
    },
  ]);
  const [showAddForm, setShowAddForm] = useState(false);

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">إدارة الدروس</h2>
          <p className="text-gray-600">رفع وإدارة المواد التعليمية</p>
        </div>
        <Button onClick={() => setShowAddForm(!showAddForm)} className="flex items-center gap-2">
          <Plus className="w-5 h-5" />
          رفع درس جديد
        </Button>
      </div>

      {/* Add Lesson Form */}
      {showAddForm && (
        <Card>
          <CardHeader>
            <CardTitle>رفع درس جديد</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>عنوان الدرس</Label>
                  <Input placeholder="أدخل عنوان الدرس" />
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
                  <Label>التاريخ</Label>
                  <Input type="date" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>وصف الدرس</Label>
                <textarea
                  className="w-full p-2 border rounded-md"
                  rows="3"
                  placeholder="اكتب وصف مختصر للدرس"
                ></textarea>
              </div>
              <div className="space-y-2">
                <Label>رفع الملف</Label>
                <div className="flex items-center gap-2">
                  <Input type="file" accept=".pdf,.doc,.docx,.ppt,.pptx" />
                  <Button type="button" variant="outline">
                    <Upload className="w-4 h-4 ml-2" />
                    اختر ملف
                  </Button>
                </div>
                <p className="text-xs text-gray-500">الصيغ المدعومة: PDF, Word, PowerPoint</p>
              </div>
              <div className="flex gap-2">
                <Button type="submit" className="flex-1">رفع الدرس</Button>
                <Button type="button" variant="outline" onClick={() => setShowAddForm(false)} className="flex-1">
                  إلغاء
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Lessons List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="w-6 h-6" />
            الدروس المرفوعة ({lessons.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {lessons.map((lesson) => (
              <Card key={lesson.id} className="border-r-4 border-r-green-500">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-green-600" />
                        <h3 className="text-lg font-bold">{lesson.title}</h3>
                        <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                          {lesson.fileType}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span><strong>المادة:</strong> {lesson.subject}</span>
                        <span><strong>الفصل:</strong> {lesson.class}</span>
                        <span><strong>التاريخ:</strong> {lesson.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Download className="w-4 h-4" />
                        <span>{lesson.downloads} تحميل</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">تعديل</Button>
                      <Button variant="outline" size="sm" className="text-red-500">حذف</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
