"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import {
  Users,
  BookOpen,
  GraduationCap,
  CalendarCheck,
  Loader2,
} from "lucide-react"; // ✅ Icons Import

// ✅ Backend Response Interface
interface DashboardStats {
  totalStudents: number;
  totalCourses: number;
  activeEnrollments: number;
  avgAttendance: number;
}

export default function DashboardHome() {
  const [stats, setStats] = useState<DashboardStats>({
    totalStudents: 0,
    totalCourses: 0,
    activeEnrollments: 0,
    avgAttendance: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // ✅ API Call
        const { data } = await api.get("/dashboard/stats");
        setStats(data);
      } catch (error) {
        console.error("Failed to load dashboard stats", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div>
      <h1 className="text-black text-3xl font-bold mb-6 flex items-center gap-2">
        Admin Dashboard
      </h1>

      {loading ? (
        // 🔄 Loading Spinner
        <div className="flex justify-center items-center h-48">
          <Loader2 className="animate-spin text-blue-600" size={40} />
          <span className="ml-2 text-gray-500">Loading overview...</span>
        </div>
      ) : (
        // 📊 Stats Grid
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Students */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-blue-500 flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
              <h2 className="text-gray-500 text-sm font-semibold uppercase tracking-wide">
                Total Students
              </h2>
              <p className="text-3xl font-bold text-gray-800 mt-2">
                {stats.totalStudents}
              </p>
            </div>
            <div className="p-3 bg-blue-50 rounded-full text-blue-600">
              <Users size={28} />
            </div>
          </div>

          {/* Card 2: Courses */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-green-500 flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
              <h2 className="text-gray-500 text-sm font-semibold uppercase tracking-wide">
                Total Courses
              </h2>
              <p className="text-3xl font-bold text-gray-800 mt-2">
                {stats.totalCourses}
              </p>
            </div>
            <div className="p-3 bg-green-50 rounded-full text-green-600">
              <BookOpen size={28} />
            </div>
          </div>

          {/* Card 3: Enrollments */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-purple-500 flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
              <h2 className="text-gray-500 text-sm font-semibold uppercase tracking-wide">
                Active Enrollments
              </h2>
              <p className="text-3xl font-bold text-gray-800 mt-2">
                {stats.activeEnrollments}
              </p>
            </div>
            <div className="p-3 bg-purple-50 rounded-full text-purple-600">
              <GraduationCap size={28} />
            </div>
          </div>

          {/* Card 4: Avg Attendance (New) */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-yellow-500 flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
              <h2 className="text-gray-500 text-sm font-semibold uppercase tracking-wide">
                Avg. Attendance
              </h2>
              <p className="text-3xl font-bold text-gray-800 mt-2">
                {stats.avgAttendance}%
              </p>
            </div>
            <div className="p-3 bg-yellow-50 rounded-full text-yellow-600">
              <CalendarCheck size={28} />
            </div>
          </div>
        </div>
      )}

      {/* Welcome Section */}
      <div className="mt-8 p-8 bg-gradient-to-r from-blue-50 to-white rounded-xl border border-blue-100">
        <h3 className="text-black text-2xl font-bold mb-2">
          Welcome Back, Admin! 👋
        </h3>
        <p className="text-black">
          Select a module from the sidebar to manage students, courses,
          enrollments, and marks efficiently.
        </p>
      </div>
    </div>
  );
}
