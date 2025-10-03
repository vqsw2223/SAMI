import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Label } from '@/components/ui/label.jsx';
import { mockStudents, mockClasses, mockGrades } from '@/lib/mockData.js';
import { generateStudentReport } from '@/lib/pdfGenerator.js';
import { Plus, Edit, Trash2, Search, Download, FileText, Printer } from 'lucide-react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

export default function StudentsManagement() {
  const [students, setStudents] = useState(mockStudents);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  const filteredStudents = students.filter(student =>
    student.fullName.includes(searchTerm) || student.studentNumber.includes(searchTerm)
  );

  const handleExportAllStudentsPDF = () => {
    setIsGeneratingPDF(true);
    
    try {
      const doc = new jsPDF();
      
      // Title
      doc.setFontSize(18);
      doc.text('Students List Report / قائمة الطلاب', 105, 20, { align: 'center' });
      
      // Date
      doc.setFontSize(10);
      doc.text(`Date / التاريخ: ${new Date().toLocaleDateString('ar-EG')}`, 20, 35);
      doc.text(`Total Students / إجمالي الطلاب: ${filteredStudents.length}`, 20, 42);
      
      // Table
      const tableData = filteredStudents.map(student => {
        const studentClass = mockClasses.find(c => c.id === student.classId);
        return [
          student.studentNumber,
          student.fullName,
          studentClass?.name || '-',
          student.dateOfBirth,
          student.gender === 'male' ? 'ذكر / Male' : 'أنثى / Female'
        ];
      });
      
      doc.autoTable({
        startY: 50,
        head: [['Student Number\nالرقم المدرسي', 'Full Name\nالاسم الكامل', 'Class\nالفصل', 'Date of Birth\nتاريخ الميلاد', 'Gender\nالجنس']],
        body: tableData,
        styles: { 
          font: 'helvetica', 
          fontSize: 9,
          halign: 'center'
        },
        headStyles: { 
          fillColor: [59, 130, 246],
          fontSize: 10,
          fontStyle: 'bold'
        },
        alternateRowStyles: {
          fillColor: [245, 247, 250]
        }
      });
      
      // Save
      doc.save(`students_list_${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('حدث خطأ أثناء إنشاء ملف PDF');
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const handlePrintStudentReport = (student) => {
    setIsGeneratingPDF(true);
    
    try {
      const doc = new jsPDF();
      
      // Header with school logo placeholder
      doc.setFillColor(59, 130, 246);
      doc.rect(0, 0, 210, 40, 'F');
      
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(22);
      doc.text('مدرسة كونيكت / Connect School', 105, 20, { align: 'center' });
      doc.setFontSize(14);
      doc.text('Student Report / تقرير الطالب', 105, 30, { align: 'center' });
      
      // Reset text color
      doc.setTextColor(0, 0, 0);
      
      // Student Information
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text('Student Information / معلومات الطالب', 20, 55);
      
      doc.setFontSize(12);
      doc.setFont('helvetica', 'normal');
      
      const studentClass = mockClasses.find(c => c.id === student.classId);
      
      const info = [
        [`Full Name / الاسم الكامل:`, student.fullName],
        [`Student Number / الرقم المدرسي:`, student.studentNumber],
        [`Class / الفصل:`, studentClass?.name || '-'],
        [`Date of Birth / تاريخ الميلاد:`, student.dateOfBirth],
        [`Gender / الجنس:`, student.gender === 'male' ? 'ذكر / Male' : 'أنثى / Female'],
        [`Report Date / تاريخ التقرير:`, new Date().toLocaleDateString('ar-EG')]
      ];
      
      let yPos = 65;
      info.forEach(([label, value]) => {
        doc.setFont('helvetica', 'bold');
        doc.text(label, 20, yPos);
        doc.setFont('helvetica', 'normal');
        doc.text(value, 90, yPos);
        yPos += 8;
      });
      
      // Grades Section
      yPos += 10;
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text('Academic Performance / الأداء الأكاديمي', 20, yPos);
      
      const studentGrades = mockGrades.filter(g => g.studentId === student.id);
      
      if (studentGrades.length > 0) {
        const gradesData = studentGrades.map(grade => {
          const subject = ['الرياضيات', 'اللغة العربية', 'العلوم'][grade.subjectId - 1] || 'مادة';
          return [
            subject,
            grade.score,
            grade.maxScore,
            `${((grade.score / grade.maxScore) * 100).toFixed(1)}%`,
            grade.gradeType
          ];
        });
        
        doc.autoTable({
          startY: yPos + 5,
          head: [['Subject\nالمادة', 'Score\nالدرجة', 'Max\nالنهاية', 'Percentage\nالنسبة', 'Type\nالنوع']],
          body: gradesData,
          styles: { 
            font: 'helvetica', 
            fontSize: 10,
            halign: 'center'
          },
          headStyles: { 
            fillColor: [16, 185, 129],
            fontStyle: 'bold'
          }
        });
      } else {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(12);
        doc.text('No grades recorded yet / لم يتم تسجيل درجات بعد', 20, yPos + 10);
      }
      
      // Footer
      const pageHeight = doc.internal.pageSize.height;
      doc.setFontSize(10);
      doc.setTextColor(128, 128, 128);

      doc.text('نظام إدارة مدرسة كونيكت', 105, pageHeight - 10, { align: 'center' });
      
      // Save
      doc.save(`student_report_${student.studentNumber}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('حدث خطأ أثناء إنشاء ملف PDF');
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500" dir="rtl">
      <div className="flex items-center justify-between">
        <div className="animate-in slide-in-from-right duration-500">
          <h2 className="text-3xl font-bold text-gray-800">إدارة الطلاب</h2>
          <p className="text-gray-600">إضافة وتعديل وحذف بيانات الطلاب</p>
        </div>
        <Button 
          onClick={() => setShowAddForm(!showAddForm)} 
          className="flex items-center gap-2 transition-all duration-300 hover:scale-105 hover:shadow-lg animate-in slide-in-from-left duration-500"
        >
          <Plus className="w-5 h-5" />
          إضافة طالب جديد
        </Button>
      </div>

      {/* Search Bar */}
      <Card className="transition-all duration-300 hover:shadow-lg animate-in fade-in slide-in-from-top duration-700">
        <CardContent className="p-4">
          <div className="flex items-center gap-2">
            <Search className="w-5 h-5 text-gray-400" />
            <Input
              placeholder="البحث عن طالب (الاسم أو الرقم المدرسي)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 transition-all duration-300 focus:scale-[1.01]"
            />
          </div>
        </CardContent>
      </Card>

      {/* Add Student Form */}
      {showAddForm && (
        <Card className="animate-in fade-in slide-in-from-top duration-500">
          <CardHeader>
            <CardTitle>إضافة طالب جديد</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>الاسم الكامل</Label>
                <Input placeholder="أدخل الاسم الكامل" className="transition-all duration-300 focus:scale-[1.01]" />
              </div>
              <div className="space-y-2">
                <Label>الرقم المدرسي</Label>
                <Input placeholder="أدخل الرقم المدرسي" className="transition-all duration-300 focus:scale-[1.01]" />
              </div>
              <div className="space-y-2">
                <Label>تاريخ الميلاد</Label>
                <Input type="date" className="transition-all duration-300 focus:scale-[1.01]" />
              </div>
              <div className="space-y-2">
                <Label>الجنس</Label>
                <select className="w-full p-2 border rounded-md transition-all duration-300 focus:scale-[1.01] focus:ring-2">
                  <option value="male">ذكر</option>
                  <option value="female">أنثى</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label>الفصل الدراسي</Label>
                <select className="w-full p-2 border rounded-md transition-all duration-300 focus:scale-[1.01] focus:ring-2">
                  {mockClasses.map(cls => (
                    <option key={cls.id} value={cls.id}>{cls.name}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2 md:col-span-2 flex gap-2">
                <Button type="submit" className="flex-1 transition-all duration-300 hover:scale-105">حفظ</Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setShowAddForm(false)} 
                  className="flex-1 transition-all duration-300 hover:scale-105"
                >
                  إلغاء
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Students Table */}
      <Card className="transition-all duration-300 hover:shadow-lg animate-in fade-in slide-in-from-bottom duration-700">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>قائمة الطلاب ({filteredStudents.length})</CardTitle>
            <Button 
              variant="outline" 
              size="sm" 
              className="flex items-center gap-2 transition-all duration-300 hover:scale-105 hover:shadow-md"
              onClick={handleExportAllStudentsPDF}
              disabled={isGeneratingPDF}
            >
              {isGeneratingPDF ? (
                <>
                  <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                  جاري الإنشاء...
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  تصدير PDF
                </>
              )}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-blue-50 to-green-50">
                <tr>
                  <th className="p-3 text-right">الرقم المدرسي</th>
                  <th className="p-3 text-right">الاسم الكامل</th>
                  <th className="p-3 text-right">الفصل</th>
                  <th className="p-3 text-right">تاريخ الميلاد</th>
                  <th className="p-3 text-right">الجنس</th>
                  <th className="p-3 text-right">الإجراءات</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student, index) => {
                  const studentClass = mockClasses.find(c => c.id === student.classId);
                  return (
                    <tr 
                      key={student.id} 
                      className="border-b hover:bg-gradient-to-r hover:from-blue-50 hover:to-green-50 transition-all duration-300"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <td className="p-3">{student.studentNumber}</td>
                      <td className="p-3 font-semibold">{student.fullName}</td>
                      <td className="p-3">{studentClass?.name}</td>
                      <td className="p-3">{student.dateOfBirth}</td>
                      <td className="p-3">{student.gender === 'male' ? 'ذكر' : 'أنثى'}</td>
                      <td className="p-3">
                        <div className="flex gap-2">
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="transition-all duration-300 hover:scale-110 hover:bg-blue-100"
                            onClick={() => handlePrintStudentReport(student)}
                            title="طباعة تقرير الطالب"
                          >
                            <Printer className="w-4 h-4 text-blue-600" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            className="transition-all duration-300 hover:scale-110 hover:bg-green-100"
                          >
                            <Edit className="w-4 h-4 text-green-600" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="transition-all duration-300 hover:scale-110 hover:bg-red-100"
                          >
                            <Trash2 className="w-4 h-4 text-red-600" />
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
