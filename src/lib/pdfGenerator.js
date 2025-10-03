import jsPDF from 'jspdf';
import 'jspdf-autotable';
import html2canvas from 'html2canvas';

// Add Arabic font support
const addArabicFont = (doc) => {
  // Note: In production, you would need to add a proper Arabic font
  // For now, we'll use the default font
  doc.setFont('helvetica');
};

export const generateStudentReport = (student, grades, attendance) => {
  const doc = new jsPDF();
  
  addArabicFont(doc);
  
  // Title
  doc.setFontSize(20);
  doc.text('Student Report / تقرير الطالب', 105, 20, { align: 'center' });
  
  // Student Info
  doc.setFontSize(12);
  doc.text(`Name / الاسم: ${student.fullName}`, 20, 40);
  doc.text(`Student Number / الرقم المدرسي: ${student.studentNumber}`, 20, 50);
  doc.text(`Class / الفصل: ${student.class}`, 20, 60);
  doc.text(`Date / التاريخ: ${new Date().toLocaleDateString('ar-EG')}`, 20, 70);
  
  // Grades Table
  doc.autoTable({
    startY: 85,
    head: [['Subject / المادة', 'Grade / الدرجة', 'Appreciation / التقدير']],
    body: grades.map(g => [g.subject, g.grade, g.appreciation]),
    styles: { font: 'helvetica', fontSize: 10 },
    headStyles: { fillColor: [59, 130, 246] }
  });
  
  // Attendance Summary
  const finalY = doc.lastAutoTable.finalY + 20;
  doc.text('Attendance Summary / ملخص الحضور', 20, finalY);
  doc.autoTable({
    startY: finalY + 10,
    head: [['Status / الحالة', 'Count / العدد']],
    body: [
      ['Present / حاضر', attendance.present],
      ['Absent / غائب', attendance.absent],
      ['Late / متأخر', attendance.late],
      ['Excused / مستأذن', attendance.excused]
    ],
    styles: { font: 'helvetica', fontSize: 10 },
    headStyles: { fillColor: [16, 185, 129] }
  });
  
  // Save
  doc.save(`student_report_${student.studentNumber}.pdf`);
};

export const generateAttendanceReport = (className, date, students, attendanceData) => {
  const doc = new jsPDF();
  
  addArabicFont(doc);
  
  // Title
  doc.setFontSize(20);
  doc.text('Attendance Report / تقرير الحضور', 105, 20, { align: 'center' });
  
  // Info
  doc.setFontSize(12);
  doc.text(`Class / الفصل: ${className}`, 20, 40);
  doc.text(`Date / التاريخ: ${date}`, 20, 50);
  
  // Attendance Table
  doc.autoTable({
    startY: 65,
    head: [['Student Number / الرقم', 'Name / الاسم', 'Status / الحالة']],
    body: students.map(s => {
      const status = attendanceData.find(a => a.studentId === s.id)?.status || 'Not Recorded';
      const statusArabic = {
        'present': 'حاضر',
        'absent': 'غائب',
        'late': 'متأخر',
        'excused': 'مستأذن'
      }[status] || 'لم يسجل';
      return [s.studentNumber, s.fullName, statusArabic];
    }),
    styles: { font: 'helvetica', fontSize: 10 },
    headStyles: { fillColor: [59, 130, 246] }
  });
  
  // Save
  doc.save(`attendance_report_${className}_${date}.pdf`);
};

export const generateGradesReport = (className, subject, students, grades) => {
  const doc = new jsPDF();
  
  addArabicFont(doc);
  
  // Title
  doc.setFontSize(20);
  doc.text('Grades Report / تقرير الدرجات', 105, 20, { align: 'center' });
  
  // Info
  doc.setFontSize(12);
  doc.text(`Class / الفصل: ${className}`, 20, 40);
  doc.text(`Subject / المادة: ${subject}`, 20, 50);
  doc.text(`Date / التاريخ: ${new Date().toLocaleDateString('ar-EG')}`, 20, 60);
  
  // Grades Table
  doc.autoTable({
    startY: 75,
    head: [['Student Number / الرقم', 'Name / الاسم', 'Grade / الدرجة', 'Appreciation / التقدير']],
    body: students.map(s => {
      const grade = grades.find(g => g.studentId === s.id);
      const appreciation = grade?.grade >= 90 ? 'ممتاز' : 
                          grade?.grade >= 75 ? 'جيد جداً' :
                          grade?.grade >= 60 ? 'جيد' : 'مقبول';
      return [s.studentNumber, s.fullName, grade?.grade || '-', appreciation];
    }),
    styles: { font: 'helvetica', fontSize: 10 },
    headStyles: { fillColor: [59, 130, 246] }
  });
  
  // Statistics
  const finalY = doc.lastAutoTable.finalY + 20;
  const validGrades = grades.filter(g => g.grade).map(g => g.grade);
  const average = validGrades.length > 0 ? 
    (validGrades.reduce((a, b) => a + b, 0) / validGrades.length).toFixed(2) : 0;
  const highest = validGrades.length > 0 ? Math.max(...validGrades) : 0;
  const lowest = validGrades.length > 0 ? Math.min(...validGrades) : 0;
  
  doc.text('Statistics / الإحصائيات', 20, finalY);
  doc.text(`Average / المتوسط: ${average}`, 20, finalY + 10);
  doc.text(`Highest / أعلى درجة: ${highest}`, 20, finalY + 20);
  doc.text(`Lowest / أقل درجة: ${lowest}`, 20, finalY + 30);
  
  // Save
  doc.save(`grades_report_${className}_${subject}.pdf`);
};

export const generateIncidentsReport = (incidents, students) => {
  const doc = new jsPDF();
  
  addArabicFont(doc);
  
  // Title
  doc.setFontSize(20);
  doc.text('Behavioral Incidents Report / تقرير المخالفات السلوكية', 105, 20, { align: 'center' });
  
  // Date
  doc.setFontSize(12);
  doc.text(`Date / التاريخ: ${new Date().toLocaleDateString('ar-EG')}`, 20, 40);
  
  // Incidents Table
  doc.autoTable({
    startY: 55,
    head: [['Student / الطالب', 'Date / التاريخ', 'Severity / الخطورة', 'Description / الوصف']],
    body: incidents.map(i => {
      const student = students.find(s => s.id === i.studentId);
      const severityArabic = {
        'low': 'بسيطة',
        'medium': 'متوسطة',
        'high': 'خطيرة'
      }[i.severity];
      return [
        student?.fullName || '-',
        new Date(i.incidentDate).toLocaleDateString('ar-EG'),
        severityArabic,
        i.description.substring(0, 50) + '...'
      ];
    }),
    styles: { font: 'helvetica', fontSize: 9 },
    headStyles: { fillColor: [239, 68, 68] },
    columnStyles: {
      3: { cellWidth: 60 }
    }
  });
  
  // Save
  doc.save(`incidents_report_${new Date().toISOString().split('T')[0]}.pdf`);
};

export const captureElementAsPDF = async (elementId, filename) => {
  const element = document.getElementById(elementId);
  if (!element) return;
  
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    logging: false
  });
  
  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF({
    orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
    unit: 'px',
    format: [canvas.width, canvas.height]
  });
  
  pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
  pdf.save(filename);
};
