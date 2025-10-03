import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Label } from '@/components/ui/label.jsx';
import { Bell, Calendar, Award, Megaphone, Plus, Pin } from 'lucide-react';

export default function Announcements({ user }) {
  const [announcements, setAnnouncements] = useState([
    {
      id: 1,
      title: 'رحلة مدرسية إلى المتحف الوطني',
      content: 'ستنظم المدرسة رحلة تعليمية إلى المتحف الوطني يوم الخميس القادم. يرجى من أولياء الأمور إرسال الموافقة.',
      type: 'event',
      date: '2025-10-05',
      isPinned: true,
      author: 'الإدارة'
    },
    {
      id: 2,
      title: 'مسابقة الرياضيات السنوية',
      content: 'تعلن المدرسة عن فتح باب التسجيل في مسابقة الرياضيات السنوية. الجوائز قيمة!',
      type: 'competition',
      date: '2025-10-03',
      isPinned: true,
      author: 'قسم الرياضيات'
    },
    {
      id: 3,
      title: 'ندوة عن التخطيط للمستقبل',
      content: 'ندوة تثقيفية للطلاب حول التخطيط الأكاديمي والمهني يوم الأحد القادم.',
      type: 'seminar',
      date: '2025-10-07',
      isPinned: false,
      author: 'الإرشاد الطلابي'
    },
    {
      id: 4,
      title: 'تعطيل الدراسة',
      content: 'تعلن المدرسة عن تعطيل الدراسة يوم الأربعاء بمناسبة العطلة الوطنية.',
      type: 'holiday',
      date: '2025-10-10',
      isPinned: false,
      author: 'الإدارة'
    },
  ]);

  const [showAddForm, setShowAddForm] = useState(false);

  const getTypeIcon = (type) => {
    switch (type) {
      case 'event':
        return <Calendar className="w-5 h-5 text-blue-600" />;
      case 'competition':
        return <Award className="w-5 h-5 text-yellow-600" />;
      case 'seminar':
        return <Megaphone className="w-5 h-5 text-purple-600" />;
      case 'holiday':
        return <Bell className="w-5 h-5 text-green-600" />;
      default:
        return <Bell className="w-5 h-5 text-gray-600" />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'event':
        return 'bg-blue-50 border-blue-200';
      case 'competition':
        return 'bg-yellow-50 border-yellow-200';
      case 'seminar':
        return 'bg-purple-50 border-purple-200';
      case 'holiday':
        return 'bg-green-50 border-green-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const getTypeText = (type) => {
    switch (type) {
      case 'event':
        return 'فعالية';
      case 'competition':
        return 'مسابقة';
      case 'seminar':
        return 'ندوة';
      case 'holiday':
        return 'عطلة';
      default:
        return 'إعلان';
    }
  };

  const pinnedAnnouncements = announcements.filter(a => a.isPinned);
  const regularAnnouncements = announcements.filter(a => !a.isPinned);

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">الإعلانات والأخبار</h2>
          <p className="text-gray-600">آخر الأخبار والفعاليات المدرسية</p>
        </div>
        {(user.role === 'admin' || user.role === 'teacher') && (
          <Button onClick={() => setShowAddForm(!showAddForm)} className="flex items-center gap-2">
            <Plus className="w-5 h-5" />
            إضافة إعلان
          </Button>
        )}
      </div>

      {/* Add Announcement Form */}
      {showAddForm && (user.role === 'admin' || user.role === 'teacher') && (
        <Card>
          <CardHeader>
            <CardTitle>إضافة إعلان جديد</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>عنوان الإعلان</Label>
                  <Input placeholder="أدخل عنوان الإعلان" />
                </div>
                <div className="space-y-2">
                  <Label>نوع الإعلان</Label>
                  <select className="w-full p-2 border rounded-md">
                    <option value="event">فعالية</option>
                    <option value="competition">مسابقة</option>
                    <option value="seminar">ندوة</option>
                    <option value="holiday">عطلة</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>التاريخ</Label>
                  <Input type="date" />
                </div>
                <div className="space-y-2 flex items-end">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4" />
                    <span>تثبيت الإعلان</span>
                  </label>
                </div>
              </div>
              <div className="space-y-2">
                <Label>محتوى الإعلان</Label>
                <textarea
                  className="w-full p-2 border rounded-md"
                  rows="4"
                  placeholder="اكتب محتوى الإعلان"
                ></textarea>
              </div>
              <div className="flex gap-2">
                <Button type="submit" className="flex-1">نشر الإعلان</Button>
                <Button type="button" variant="outline" onClick={() => setShowAddForm(false)} className="flex-1">
                  إلغاء
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Pinned Announcements */}
      {pinnedAnnouncements.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Pin className="w-5 h-5 text-red-500" />
            إعلانات مثبتة
          </h3>
          {pinnedAnnouncements.map((announcement) => (
            <Card key={announcement.id} className={`border-2 ${getTypeColor(announcement.type)}`}>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white rounded-full shadow-sm">
                    {getTypeIcon(announcement.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-bold text-gray-800">{announcement.title}</h3>
                      <span className="px-3 py-1 bg-white rounded-full text-xs font-semibold">
                        {getTypeText(announcement.type)}
                      </span>
                      <Pin className="w-4 h-4 text-red-500" />
                    </div>
                    <p className="text-gray-700 mb-3">{announcement.content}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {announcement.date}
                      </span>
                      <span>•</span>
                      <span>{announcement.author}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Regular Announcements */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-gray-800">جميع الإعلانات</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {regularAnnouncements.map((announcement) => (
            <Card key={announcement.id} className={`hover:shadow-lg transition-shadow ${getTypeColor(announcement.type)}`}>
              <CardContent className="p-5">
                <div className="flex items-start gap-3 mb-3">
                  {getTypeIcon(announcement.type)}
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-800 mb-1">{announcement.title}</h4>
                    <span className="px-2 py-1 bg-white rounded text-xs font-semibold">
                      {getTypeText(announcement.type)}
                    </span>
                  </div>
                </div>
                <p className="text-sm text-gray-700 mb-3">{announcement.content}</p>
                <div className="flex items-center gap-3 text-xs text-gray-600">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {announcement.date}
                  </span>
                  <span>•</span>
                  <span>{announcement.author}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
