import { useState } from 'react';
import { Button } from '@/components/ui/button.jsx';
import { Input } from '@/components/ui/input.jsx';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Label } from '@/components/ui/label.jsx';
import { mockUsers } from '@/lib/mockData.js';
import logo from '../assets/logo.jpeg';
import { LogIn, User, Lock, Loader2 } from 'lucide-react';

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate loading for better UX
    await new Promise(resolve => setTimeout(resolve, 800));

    const user = mockUsers.find(
      (u) => u.username === username && u.password === password
    );

    if (user) {
      onLogin(user);
    } else {
      setError('اسم المستخدم أو كلمة المرور غير صحيحة');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-green-50 to-orange-50 p-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 bg-blue-200/30 rounded-full -top-48 -right-48 animate-pulse"></div>
        <div className="absolute w-96 h-96 bg-green-200/30 rounded-full -bottom-48 -left-48 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute w-64 h-64 bg-orange-200/30 rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <Card className="w-full max-w-md shadow-2xl border-t-4 border-t-blue-500 relative z-10 transform transition-all duration-500 hover:scale-[1.02] hover:shadow-3xl animate-in fade-in slide-in-from-bottom-8 duration-700">
        <CardHeader className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-green-500 to-orange-500 rounded-full blur-xl opacity-40 group-hover:opacity-60 transition-opacity duration-500 animate-pulse"></div>
              <img 
                src={logo} 
                alt="مدرسة كونيكت" 
                className="w-32 h-32 object-contain rounded-full shadow-lg relative transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500" 
              />
            </div>
          </div>
          <div className="space-y-2">
            <CardTitle className="text-3xl font-bold text-gray-800 animate-in fade-in slide-in-from-top-4 duration-500">
              مدرسة كونيكت
            </CardTitle>
            <CardDescription className="text-lg animate-in fade-in slide-in-from-top-6 duration-700">
              نظام إدارة مدرسي متكامل
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2 animate-in fade-in slide-in-from-right-4 duration-500">
              <Label htmlFor="username" className="text-right flex items-center gap-2">
                <User className="w-4 h-4" />
                اسم المستخدم
              </Label>
              <Input
                id="username"
                type="text"
                placeholder="أدخل اسم المستخدم"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="text-right transition-all duration-300 focus:scale-[1.02] focus:shadow-lg"
                dir="rtl"
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2 animate-in fade-in slide-in-from-right-6 duration-700">
              <Label htmlFor="password" className="text-right flex items-center gap-2">
                <Lock className="w-4 h-4" />
                كلمة المرور
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="أدخل كلمة المرور"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="text-right transition-all duration-300 focus:scale-[1.02] focus:shadow-lg"
                dir="rtl"
                disabled={isLoading}
              />
            </div>
            {error && (
              <div className="text-red-500 text-sm text-right bg-red-50 p-3 rounded-md border border-red-200 animate-in fade-in shake duration-500">
                {error}
              </div>
            )}
            <Button 
              type="submit" 
              className="w-full bg-blue-600 hover:bg-blue-700 transition-all duration-300 hover:scale-105 hover:shadow-xl flex items-center justify-center gap-2 transform active:scale-95"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  جاري التحميل...
                </>
              ) : (
                <>
                  <LogIn className="w-5 h-5" />
                  تسجيل الدخول
                </>
              )}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4">
          <div className="text-sm text-gray-600 text-center w-full animate-in fade-in duration-1000">
            <p className="font-semibold mb-2">حسابات تجريبية:</p>
            <div className="grid grid-cols-2 gap-2 text-xs bg-gradient-to-br from-gray-50 to-gray-100 p-3 rounded-md shadow-inner">
              <div className="text-right p-2 rounded hover:bg-white hover:shadow-md transition-all duration-200 cursor-pointer">
                <p className="font-bold text-blue-600">الإدارة:</p>
                <p>admin / admin123</p>
              </div>
              <div className="text-right p-2 rounded hover:bg-white hover:shadow-md transition-all duration-200 cursor-pointer">
                <p className="font-bold text-green-600">المعلم:</p>
                <p>teacher1 / teacher123</p>
              </div>
              <div className="text-right p-2 rounded hover:bg-white hover:shadow-md transition-all duration-200 cursor-pointer">
                <p className="font-bold text-orange-600">الطالب:</p>
                <p>student1 / student123</p>
              </div>
              <div className="text-right p-2 rounded hover:bg-white hover:shadow-md transition-all duration-200 cursor-pointer">
                <p className="font-bold text-purple-600">ولي الأمر:</p>
                <p>parent1 / parent123</p>
              </div>
            </div>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
