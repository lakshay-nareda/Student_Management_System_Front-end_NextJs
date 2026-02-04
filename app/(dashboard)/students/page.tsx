"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/lib/axios";
// ✅ 1. Icons import kiye Pagination ke liye
import { Edit, Trash2, Eye, Plus, Search, ChevronLeft, ChevronRight } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

interface Student {
  student_id: string;
  first_name: string;
  last_name: string;
  email: string;
  status: string;
}

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // ✅ 2. Pagination States Add kiye
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 2; // 👈 Yahan limit 2 kar di hai (User Demand)

  const fetchStudents = async () => {
    setLoading(true);
    try {
      // ✅ 3. API URL me page aur limit bheja
      const { data } = await api.get(`/students?search=${search}&page=${page}&limit=${limit}`);
      
      setStudents(data.data);
      setTotalPages(data.meta.last_page); // Backend se total pages update kiye
    } catch (error) {
      toast.error("Failed to load students");
    } finally {
      setLoading(false);
    }
  };

  // ✅ 4. Jab Search change ho, to Page 1 par reset karo
  useEffect(() => {
    setPage(1);
  }, [search]);

  // ✅ 5. Jab Page ya Search change ho, tab data fetch karo
  useEffect(() => {
    fetchStudents();
  }, [page, search]); // 'page' dependency zaroori hai

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this student?")) return;
    try {
      await api.delete(`/students/${id}`);
      toast.success("Student deleted");
      fetchStudents();
    } catch (error) {
      toast.error("Failed to delete");
    }
  };

  return (
    <div>
      <Toaster />
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-black text-2xl font-bold">Students Management</h1>
        <Link
          href="/students/add"
          className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-blue-700"
        >
          <Plus size={18} /> Add New Student
        </Link>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded shadow mb-4 flex gap-2 items-center">
        <Search className="text-gray-400" />
        <input
          type="text"
          placeholder="Search by name or email..."
          className="text-black w-full outline-none"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded shadow overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 text-gray-700 uppercase text-sm">
            <tr>
              <th className="p-4 border-b">Name</th>
              <th className="p-4 border-b">Email</th>
              <th className="p-4 border-b">Status</th>
              <th className="p-4 border-b text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={4} className="p-4 text-center">Loading...</td>
              </tr>
            ) : students.length === 0 ? (
              <tr>
                <td colSpan={4} className="p-4 text-center">No students found</td>
              </tr>
            ) : (
              students.map((student) => (
                <tr key={student.student_id} className="hover:bg-gray-50 border-b last:border-0">
                  <td className="text-black p-4 font-medium">
                    {student.first_name} {student.last_name}
                  </td>
                  <td className="p-4 text-gray-600">{student.email}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs ${
                        student.status === "active" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                      }`}>
                      {student.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="p-4 flex justify-center gap-2">
                    <Link href={`/students/${student.student_id}`} className="p-2 text-gray-600 hover:text-blue-600">
                      <Eye size={18} />
                    </Link>
                    <Link href={`/students/${student.student_id}/edit`} className="p-2 text-gray-600 hover:text-yellow-600">
                      <Edit size={18} />
                    </Link>
                    <button onClick={() => handleDelete(student.student_id)} className="p-2 text-gray-600 hover:text-red-600">
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ✅ 6. Pagination Controls - Sirf tab dikhenge jab data ho */}
      {!loading && students.length > 0 && (
        <div className="flex justify-between items-center mt-4 bg-white p-4 rounded shadow">
          <span className="text-gray-600 text-sm">
            Page <span className="font-bold text-black">{page}</span> of {totalPages}
          </span>

          <div className="flex gap-2">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="p-2 border rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed text-black"
            >
              <ChevronLeft size={20} />
            </button>

            <button
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
              className="p-2 border rounded hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed text-black"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      )}

    </div>
  );
}