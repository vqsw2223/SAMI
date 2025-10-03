import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Label } from '@/components/ui/label.jsx';
import { mockIncidents, mockStudents } from '@/lib/mockData.js';
import { Plus, AlertTriangle, Download, Bell } from 'lucide-react';

export default function IncidentsManagement() {
  const [incidents, setIncidents] = useState(mockIncidents);
  const [showAddForm, setShowAddForm] = useState(false);

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'low':
        return 'bg-yellow-100 text-yellow-800';
      case 'medium':
        return 'bg-orange-100 text-orange-800';
      case 'high':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getSeverityText = (severity) => {
    switch (severity) {
      case 'low':
        return 'بسيطة';
      case 'medium':
        return 'متوسطة';
      case 'high':
        return 'خطيرة';
      default:
        return '-';
    }
  };

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">إدارة المخالفات السلوكية</h2>
          <p className="text-gray-600">تسجيل ومتابعة المخالفات السلوكية للطلاب</p>
        </div>
        <Button onClick={() => setShowAddForm(!showAddForm)} className="flex items-center gap-2">
          <Plus className="w-5 h-5" />
          تسجيل مخالفة جديدة
        </Button>
      </div>

      {/* Add Incident Form */}
      {showAddForm && (
        <Card>
          <CardHeader>
            <CardTitle>تسجيل مخالفة سلوكية جديدة</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>الطالب</Label>
                  <select className="w-full p-2 border rounded-md">
                    {mockStudents.map(student => (
                      <option key={student.id} value={student.id}>
                        {student.fullName} - {student.studentNumber}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>تاريخ ووقت المخالفة</Label>
                  <Input type="datetime-local" />
                </div>
                <div className="space-y-2">
                  <Label>درجة الخطورة</Label>
                  <select className="w-full p-2 border rounded-md">
                    <option value="low">بسيطة</option>
                    <option value="medium">متوسطة</option>
                    <option value="high">خطيرة</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <Label>إشعار ولي الأمر</Label>
                  <select className="w-full p-2 border rounded-md">
                    <option value="true">نعم</option>
                    <option value="false">لا</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <Label>وصف المخالفة</Label>
                <textarea
                  className="w-full p-2 border rounded-md"
                  rows="3"
                  placeholder="اكتب وصف تفصيلي للمخالفة"
                ></textarea>
              </div>
              <div className="space-y-2">
                <Label>الإجراء المتخذ</Label>
                <textarea
                  className="w-full p-2 border rounded-md"
                  rows="2"
                  placeholder="اكتب الإجراء المتخذ"
                ></textarea>
              </div>
              <div className="flex gap-2">
                <Button type="submit" className="flex-1">حفظ</Button>
                <Button type="button" variant="outline" onClick={() => setShowAddForm(false)} className="flex-1">
                  إلغاء
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Incidents List */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-6 h-6" />
              سجل المخالفات ({incidents.length})
            </CardTitle>
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              تصدير PDF
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {incidents.map((incident) => {
              const student = mockStudents.find(s => s.id === incident.studentId);
              return (
                <Card key={incident.id} className="border-r-4 border-r-red-500">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-3">
                          <h3 className="text-lg font-bold">{student?.fullName}</h3>
                          <span className="text-sm text-gray-600">({student?.studentNumber})</span>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getSeverityColor(incident.severity)}`}>
                            {getSeverityText(incident.severity)}
                          </span>
                          {incident.notifiedParent && (
                            <span className="flex items-center gap-1 text-xs text-blue-600">
                              <Bell className="w-3 h-3" />
                              تم إشعار ولي الأمر
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">
                          <strong>التاريخ:</strong> {new Date(incident.incidentDate).toLocaleDateString('ar-EG')}
                        </p>
                        <p className="text-sm">
                          <strong>الوصف:</strong> {incident.description}
                        </p>
                        <p className="text-sm text-green-700">
                          <strong>الإجراء المتخذ:</strong> {incident.actionTaken}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">تعديل</Button>
                        <Button variant="outline" size="sm" className="text-red-500">حذف</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
