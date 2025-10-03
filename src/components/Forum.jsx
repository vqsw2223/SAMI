import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Label } from '@/components/ui/label.jsx';
import { MessageSquare, Award, Star, TrendingUp, Plus, ThumbsUp, MessageCircle } from 'lucide-react';

export default function Forum({ user }) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'الكل', icon: MessageSquare },
    { id: 'subjects', name: 'المواد الدراسية', icon: MessageSquare },
    { id: 'activities', name: 'الأنشطة والمواهب', icon: Star },
    { id: 'questions', name: 'الاستفسارات', icon: MessageCircle },
    { id: 'announcements', name: 'الإعلانات الطلابية', icon: TrendingUp },
  ];

  const posts = [
    {
      id: 1,
      title: 'سؤال عن درس الجبر',
      content: 'هل يمكن أحد أن يشرح لي المعادلات التربيعية؟',
      author: 'خالد الطالب - ST001',
      authorId: 1,
      category: 'subjects',
      likes: 5,
      replies: 3,
      points: 10,
      date: '2025-10-01'
    },
    {
      id: 2,
      title: 'مسابقة الرياضيات القادمة',
      content: 'من يريد المشاركة في مسابقة الرياضيات؟',
      author: 'عمر الطالب - ST002',
      authorId: 2,
      category: 'activities',
      likes: 12,
      replies: 8,
      points: 25,
      date: '2025-09-30'
    },
  ];

  const topStudents = [
    { name: 'خالد الطالب', studentNumber: 'ST001', points: 250, badge: 'ذهبي' },
    { name: 'عمر الطالب', studentNumber: 'ST002', points: 180, badge: 'فضي' },
    { name: 'فاطمة الطالبة', studentNumber: 'ST003', points: 150, badge: 'برونزي' },
  ];

  const getBadgeColor = (badge) => {
    switch (badge) {
      case 'ذهبي':
        return 'bg-yellow-400 text-yellow-900';
      case 'فضي':
        return 'bg-gray-300 text-gray-800';
      case 'برونزي':
        return 'bg-orange-400 text-orange-900';
      default:
        return 'bg-blue-400 text-blue-900';
    }
  };

  const filteredPosts = selectedCategory === 'all' 
    ? posts 
    : posts.filter(p => p.category === selectedCategory);

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">المنتدى الطلابي</h2>
          <p className="text-gray-600">منصة للتواصل والمشاركة بين الطلاب</p>
        </div>
        {user.role === 'student' && (
          <Button className="flex items-center gap-2">
            <Plus className="w-5 h-5" />
            موضوع جديد
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="space-y-6">
          {/* Categories */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">الأقسام</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {categories.map((cat) => (
                <Button
                  key={cat.id}
                  variant={selectedCategory === cat.id ? 'default' : 'ghost'}
                  className="w-full justify-start"
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  <cat.icon className="w-4 h-4 ml-2" />
                  {cat.name}
                </Button>
              ))}
            </CardContent>
          </Card>

          {/* Top Students */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Award className="w-5 h-5" />
                الطلاب المتميزون
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {topStudents.map((student, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                  <div>
                    <p className="font-semibold text-sm">{student.name}</p>
                    <p className="text-xs text-gray-600">{student.studentNumber}</p>
                  </div>
                  <div className="text-right">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${getBadgeColor(student.badge)}`}>
                      {student.badge}
                    </span>
                    <p className="text-xs text-gray-600 mt-1">{student.points} نقطة</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Rules */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">قواعد المنتدى</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm space-y-2 text-gray-700">
                <li>• استخدام الاسم الحقيقي والرقم المدرسي</li>
                <li>• الاحترام المتبادل بين الطلاب</li>
                <li>• عدم نشر محتوى غير لائق</li>
                <li>• التركيز على المواضيع الدراسية</li>
                <li>• الإشراف من قبل المعلمين</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-4">
          {filteredPosts.map((post) => (
            <Card key={post.id} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{post.title}</h3>
                    <p className="text-gray-600 mb-3">{post.content}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="font-semibold text-blue-600">{post.author}</span>
                      <span>•</span>
                      <span>{post.date}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500" />
                        {post.points} نقطة
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 items-center">
                    <Button variant="ghost" size="sm" className="flex items-center gap-1">
                      <ThumbsUp className="w-4 h-4" />
                      {post.likes}
                    </Button>
                    <Button variant="ghost" size="sm" className="flex items-center gap-1">
                      <MessageCircle className="w-4 h-4" />
                      {post.replies}
                    </Button>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">عرض التفاصيل</Button>
                  <Button variant="outline" size="sm">رد</Button>
                </div>
              </CardContent>
            </Card>
          ))}

          {filteredPosts.length === 0 && (
            <Card>
              <CardContent className="p-12 text-center">
                <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">لا توجد مواضيع في هذا القسم</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
