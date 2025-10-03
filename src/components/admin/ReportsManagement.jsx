import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Button } from '@/components/ui/button.jsx';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Download, FileText, TrendingUp, Users, Loader2 } from 'lucide-react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import html2canvas from 'html2canvas';

export default function ReportsManagement() {
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [currentReport, setCurrentReport] = useState('');

  // Sample data for charts
  const attendanceData = [
    { name: 'الأحد', حاضر: 240, غائب: 10 },
    { name: 'الاثنين', حاضر: 235, غائب: 15 },
    { name: 'الثلاثاء', حاضر: 245, غائب: 5 },
    { name: 'الأربعاء', حاضر: 238, غائب: 12 },
    { name: 'الخميس', حاضر: 242, غائب: 8 },
  ];

  const gradesData = [
    { name: 'ممتاز', value: 45, color: '#10b981' },
    { name: 'جيد جداً', value: 80, color: '#3b82f6' },
    { name: 'جيد', value: 70, color: '#f59e0b' },
    { name: 'مقبول', value: 35, color: '#ef4444' },
  ];

  const subjectsPerformance = [
    { name: 'الرياضيات', average: 85 },
    { name: 'اللغة العربية', average: 88 },
    { name: 'العلوم', average: 82 },
    { name: 'الإنجليزية', average: 79 },
    { name: 'التربية الإسلامية', average: 92 },
  ];

  const generateAttendanceReport = async () => {
    setIsGeneratingPDF(true);
    setCurrentReport('attendance');
    
    try {
      const doc = new jsPDF();
      
      // Header
      doc.setFillColor(59, 130, 246);
      doc.rect(0, 0, 210, 35, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(20);
      doc.text('تقرير الحضور والغياب', 105, 15, { align: 'center' });
      doc.text('Attendance Report', 105, 25, { align: 'center' });
      
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(12);
      doc.text(`Date / التاريخ: ${new Date().toLocaleDateString('ar-EG')}`, 20, 45);
      
      // Summary Statistics
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('Weekly Summary / الملخص الأسبوعي', 20, 60);
      
      const totalPresent = attendanceData.reduce((sum, day) => sum + day.حاضر, 0);
      const totalAbsent = attendanceData.reduce((sum, day) => sum + day.غائب, 0);
      const total = totalPresent + totalAbsent;
      const attendanceRate = ((totalPresent / total) * 100).toFixed(1);
      
      doc.autoTable({
        startY: 65,
        head: [['Metric / المؤشر', 'Value / القيمة']],
        body: [
          ['Total Present / إجمالي الحضور', totalPresent.toString()],
          ['Total Absent / إجمالي الغياب', totalAbsent.toString()],
          ['Attendance Rate / معدل الحضور', `${attendanceRate}%`]
        ],
        styles: { fontSize: 11, halign: 'center' },
        headStyles: { fillColor: [59, 130, 246] }
      });
      
      // Daily Breakdown
      const finalY = doc.lastAutoTable.finalY + 15;
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('Daily Breakdown / التفصيل اليومي', 20, finalY);
      
      doc.autoTable({
        startY: finalY + 5,
        head: [['Day / اليوم', 'Present / حاضر', 'Absent / غائب', 'Total / المجموع', 'Rate / المعدل']],
        body: attendanceData.map(day => [
          day.name,
          day.حاضر.toString(),
          day.غائب.toString(),
          (day.حاضر + day.غائب).toString(),
          `${((day.حاضر / (day.حاضر + day.غائب)) * 100).toFixed(1)}%`
        ]),
        styles: { fontSize: 10, halign: 'center' },
        headStyles: { fillColor: [16, 185, 129] }
      });
      
      doc.save(`attendance_report_${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('حدث خطأ أثناء إنشاء ملف PDF');
    } finally {
      setIsGeneratingPDF(false);
      setCurrentReport('');
    }
  };

  const generateGradesReport = async () => {
    setIsGeneratingPDF(true);
    setCurrentReport('grades');
    
    try {
      const doc = new jsPDF();
      
      // Header
      doc.setFillColor(16, 185, 129);
      doc.rect(0, 0, 210, 35, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(20);
      doc.text('تقرير الدرجات الأكاديمية', 105, 15, { align: 'center' });
      doc.text('Academic Grades Report', 105, 25, { align: 'center' });
      
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(12);
      doc.text(`Date / التاريخ: ${new Date().toLocaleDateString('ar-EG')}`, 20, 45);
      
      // Grades Distribution
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('Grades Distribution / توزيع الدرجات', 20, 60);
      
      const totalStudents = gradesData.reduce((sum, grade) => sum + grade.value, 0);
      
      doc.autoTable({
        startY: 65,
        head: [['Grade / التقدير', 'Count / العدد', 'Percentage / النسبة']],
        body: gradesData.map(grade => [
          grade.name,
          grade.value.toString(),
          `${((grade.value / totalStudents) * 100).toFixed(1)}%`
        ]),
        styles: { fontSize: 11, halign: 'center' },
        headStyles: { fillColor: [16, 185, 129] }
      });
      
      // Subjects Performance
      const finalY = doc.lastAutoTable.finalY + 15;
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('Subjects Performance / أداء المواد', 20, finalY);
      
      const overallAverage = (subjectsPerformance.reduce((sum, subject) => sum + subject.average, 0) / subjectsPerformance.length).toFixed(1);
      
      doc.autoTable({
        startY: finalY + 5,
        head: [['Subject / المادة', 'Average / المتوسط']],
        body: [
          ...subjectsPerformance.map(subject => [subject.name, subject.average.toString()]),
          ['Overall Average / المتوسط العام', overallAverage]
        ],
        styles: { fontSize: 11, halign: 'center' },
        headStyles: { fillColor: [59, 130, 246] },
        footStyles: { fillColor: [16, 185, 129], fontStyle: 'bold' }
      });
      
      doc.save(`grades_report_${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('حدث خطأ أثناء إنشاء ملف PDF');
    } finally {
      setIsGeneratingPDF(false);
      setCurrentReport('');
    }
  };

  const generateIncidentsReport = async () => {
    setIsGeneratingPDF(true);
    setCurrentReport('incidents');
    
    try {
      const doc = new jsPDF();
      
      // Header
      doc.setFillColor(249, 115, 22);
      doc.rect(0, 0, 210, 35, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(20);
      doc.text('تقرير المخالفات السلوكية', 105, 15, { align: 'center' });
      doc.text('Behavioral Incidents Report', 105, 25, { align: 'center' });
      
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(12);
      doc.text(`Date / التاريخ: ${new Date().toLocaleDateString('ar-EG')}`, 20, 45);
      
      // Summary
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('Monthly Summary / الملخص الشهري', 20, 60);
      
      doc.autoTable({
        startY: 65,
        head: [['Severity / الخطورة', 'Count / العدد']],
        body: [
          ['Low / بسيطة', '5'],
          ['Medium / متوسطة', '4'],
          ['High / خطيرة', '3'],
          ['Total / المجموع', '12']
        ],
        styles: { fontSize: 11, halign: 'center' },
        headStyles: { fillColor: [249, 115, 22] },
        footStyles: { fillColor: [239, 68, 68], fontStyle: 'bold' }
      });
      
      doc.save(`incidents_report_${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('حدث خطأ أثناء إنشاء ملف PDF');
    } finally {
      setIsGeneratingPDF(false);
      setCurrentReport('');
    }
  };

  const generateTeachersReport = async () => {
    setIsGeneratingPDF(true);
    setCurrentReport('teachers');
    
    try {
      const doc = new jsPDF();
      
      // Header
      doc.setFillColor(147, 51, 234);
      doc.rect(0, 0, 210, 35, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(20);
      doc.text('تقرير أداء المعلمين', 105, 15, { align: 'center' });
      doc.text('Teachers Performance Report', 105, 25, { align: 'center' });
      
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(12);
      doc.text(`Date / التاريخ: ${new Date().toLocaleDateString('ar-EG')}`, 20, 45);
      
      // Teachers Data
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('Teachers Overview / نظرة عامة', 20, 60);
      
      doc.autoTable({
        startY: 65,
        head: [['Teacher / المعلم', 'Subject / المادة', 'Classes / الفصول', 'Rating / التقييم']],
        body: [
          ['محمد المعلم', 'الرياضيات', '3', '4.5/5'],
          ['أحمد المعلم', 'اللغة العربية', '4', '4.7/5'],
          ['فاطمة المعلمة', 'العلوم', '3', '4.8/5']
        ],
        styles: { fontSize: 11, halign: 'center' },
        headStyles: { fillColor: [147, 51, 234] }
      });
      
      doc.save(`teachers_report_${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('حدث خطأ أثناء إنشاء ملف PDF');
    } finally {
      setIsGeneratingPDF(false);
      setCurrentReport('');
    }
  };

  const reportTypes = [
    {
      title: 'تقرير الحضور والغياب',
      description: 'تقرير شامل عن حضور وغياب الطلاب',
      icon: Users,
      color: 'bg-blue-500',
      handler: generateAttendanceReport,
      id: 'attendance'
    },
    {
      title: 'تقرير الدرجات الأكاديمية',
      description: 'تقرير تفصيلي عن درجات الطلاب',
      icon: TrendingUp,
      color: 'bg-green-500',
      handler: generateGradesReport,
      id: 'grades'
    },
    {
      title: 'تقرير المخالفات السلوكية',
      description: 'تقرير عن المخالفات السلوكية',
      icon: FileText,
      color: 'bg-orange-500',
      handler: generateIncidentsReport,
      id: 'incidents'
    },
    {
      title: 'تقرير أداء المعلمين',
      description: 'تقرير عن أداء المعلمين',
      icon: Users,
      color: 'bg-purple-500',
      handler: generateTeachersReport,
      id: 'teachers'
    },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500" dir="rtl">
      <div className="animate-in slide-in-from-right duration-500">
        <h2 className="text-3xl font-bold text-gray-800">التقارير والإحصائيات</h2>
        <p className="text-gray-600">عرض وتحليل البيانات المدرسية</p>
      </div>

      {/* Report Types */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {reportTypes.map((report, index) => (
          <Card 
            key={index} 
            className="hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer animate-in fade-in slide-in-from-bottom duration-700"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center space-y-3">
                <div className={`${report.color} p-4 rounded-full transition-transform duration-300 hover:scale-110 hover:rotate-12`}>
                  <report.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold">{report.title}</h3>
                <p className="text-sm text-gray-600">{report.description}</p>
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="w-full flex items-center justify-center gap-2 transition-all duration-300 hover:scale-105 hover:shadow-md"
                  onClick={report.handler}
                  disabled={isGeneratingPDF}
                >
                  {isGeneratingPDF && currentReport === report.id ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      جاري الإنشاء...
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      تحميل PDF
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Chart */}
        <Card className="transition-all duration-300 hover:shadow-lg animate-in fade-in slide-in-from-left duration-700">
          <CardHeader>
            <CardTitle>إحصائيات الحضور الأسبوعية</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="حاضر" fill="#10b981" />
                <Bar dataKey="غائب" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Grades Distribution */}
        <Card className="transition-all duration-300 hover:shadow-lg animate-in fade-in slide-in-from-right duration-700">
          <CardHeader>
            <CardTitle>توزيع الدرجات</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={gradesData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {gradesData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Subjects Performance */}
        <Card className="lg:col-span-2 transition-all duration-300 hover:shadow-lg animate-in fade-in slide-in-from-bottom duration-900">
          <CardHeader>
            <CardTitle>متوسط الأداء حسب المادة</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={subjectsPerformance}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="average" stroke="#3b82f6" strokeWidth={2} name="المتوسط" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'معدل الحضور', value: '95%', color: 'text-green-600' },
          { label: 'متوسط الدرجات', value: '85.2', color: 'text-blue-600' },
          { label: 'المخالفات هذا الشهر', value: '12', color: 'text-orange-600' },
          { label: 'الواجبات المسلمة', value: '92%', color: 'text-purple-600' }
        ].map((stat, index) => (
          <Card 
            key={index}
            className="transition-all duration-300 hover:shadow-lg hover:scale-105 animate-in fade-in slide-in-from-bottom duration-1000"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <CardContent className="p-6 text-center">
              <p className="text-sm text-gray-600 mb-2">{stat.label}</p>
              <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
