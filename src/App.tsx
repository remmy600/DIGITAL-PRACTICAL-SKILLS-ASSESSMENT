/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  UserPlus, 
  Trash2, 
  Edit3, 
  Plus, 
  X, 
  Check, 
  Loader2,
  GraduationCap,
  Calendar,
  Layers,
  FileText,
  Info
} from 'lucide-react';

interface Student {
  id: string;
  name: string;
  age: number;
  grade: string;
}

const StudentCardSkeleton = () => (
  <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm animate-pulse">
    <div className="flex justify-between items-start mb-6">
      <div className="w-12 h-12 bg-slate-100 rounded-xl" />
      <div className="flex gap-1">
        <div className="w-8 h-8 bg-slate-50 rounded-lg" />
        <div className="w-8 h-8 bg-slate-50 rounded-lg" />
      </div>
    </div>
    <div className="flex flex-col flex-1 space-y-4">
      <div className="h-6 bg-slate-100 rounded-md w-3/4" />
      <div className="grid grid-cols-2 gap-3 mt-auto">
        <div className="bg-slate-50 rounded-lg p-3 border border-slate-100 h-16" />
        <div className="bg-indigo-50/30 rounded-lg p-3 border border-indigo-100/30 h-16" />
      </div>
    </div>
  </div>
);

export default function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAssessmentOpen, setIsAssessmentOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    grade: ''
  });

  const fetchStudents = async () => {
    try {
      const res = await fetch('/students');
      const data = await res.json();
      setStudents(data);
    } catch (error) {
      console.error('Failed to fetch students:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleOpenModal = (student: Student | null = null) => {
    if (student) {
      setEditingStudent(student);
      setFormData({
        name: student.name,
        age: student.age.toString(),
        grade: student.grade
      });
    } else {
      setEditingStudent(null);
      setFormData({
        name: '',
        age: '',
        grade: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingStudent(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editingStudent ? 'PUT' : 'POST';
    const url = editingStudent ? `/students/${editingStudent.id}` : '/students';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          age: parseInt(formData.age),
          grade: formData.grade
        }),
      });

      if (res.ok) {
        fetchStudents();
        handleCloseModal();
      }
    } catch (error) {
      console.error('Failed to save student:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this student?')) return;
    try {
      const res = await fetch(`/students/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchStudents();
      }
    } catch (error) {
      console.error('Failed to delete student:', error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <GraduationCap size={24} />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-900 leading-none">EduREST Manager</h1>
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Skill Assessment Project</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsAssessmentOpen(true)}
              className="flex items-center gap-2 px-3 py-2 text-slate-600 hover:bg-slate-100 rounded-md transition-colors font-medium text-sm"
            >
              <Info size={18} />
              <span className="hidden sm:inline">Assessment Info</span>
            </button>
            <button 
              onClick={() => handleOpenModal()}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-bold transition-all flex items-center gap-2 shadow-sm active:scale-95"
            >
              <Plus size={18} />
              <span>Add Student</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Banner */}
        <div className="bg-indigo-900 rounded-2xl p-8 mb-8 text-white relative overflow-hidden shadow-xl">
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl font-black mb-2">Student Practical Skills API</h2>
            <p className="text-indigo-100 text-lg opacity-90">Competency demonstrated: Developing and testing a RESTful API using Node.js and Express.js.</p>
          </div>
          <div className="absolute -right-12 -bottom-12 opacity-10 rotate-12">
            <GraduationCap size={240} />
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <StudentCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode='popLayout'>
              {students.map((student) => (
                <motion.div 
                  key={student.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-all group border-b-4 border-b-indigo-500/10 hover:border-b-indigo-500"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 bg-slate-50 text-indigo-600 rounded-xl flex items-center justify-center font-bold text-xl border border-slate-100">
                      {student.name.charAt(0)}
                    </div>
                    <div className="flex gap-1">
                      <button 
                        onClick={() => handleOpenModal(student)}
                        className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                        title="Edit Record"
                      >
                        <Edit3 size={16} />
                      </button>
                      <button 
                        onClick={() => handleDelete(student.id)}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                        title="Delete Record"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  
                  <div className="flex flex-col flex-1">
                    <h3 className="text-xl font-extrabold text-slate-800 truncate mb-4">{student.name}</h3>
                    
                    <div className="grid grid-cols-2 gap-3 mt-auto">
                      <div className="bg-slate-50 rounded-lg p-3 border border-slate-100">
                        <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Age</span>
                        <div className="flex items-center gap-2 text-slate-700 font-bold">
                          <Calendar size={14} className="text-indigo-500" />
                          {student.age}
                        </div>
                      </div>
                      <div className="bg-indigo-50 rounded-lg p-3 border border-indigo-100/50">
                        <span className="text-[10px] uppercase font-bold text-indigo-400 block mb-1">Academic Grade</span>
                        <div className="flex items-center gap-2 text-indigo-700 font-bold">
                          <Layers size={14} className="text-indigo-500" />
                          {student.grade}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {students.length === 0 && (
              <div className="col-span-full py-24 text-center bg-white rounded-2xl border border-slate-200 border-dashed">
                <Users className="mx-auto text-slate-200 mb-6" size={64} />
                <h3 className="text-2xl font-black text-slate-400">Database Empty</h3>
                <p className="text-slate-400 mt-2 text-lg">Waiting for first student record entry.</p>
                <button 
                  onClick={() => handleOpenModal()}
                  className="mt-8 px-6 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all flex items-center gap-2 mx-auto active:scale-95 shadow-lg"
                >
                  <UserPlus size={20} />
                  Register New Student
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Forms & Modals */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseModal}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="px-8 py-8 bg-slate-50 border-b border-slate-200">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-black text-slate-800">
                      {editingStudent ? 'Update Record' : 'Record Entry'}
                    </h2>
                    <p className="text-slate-500 text-sm font-medium">Student Digital Practical Skills Assessment</p>
                  </div>
                  <button onClick={handleCloseModal} className="text-slate-400 hover:text-slate-600 p-2">
                    <X size={24} />
                  </button>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="p-8 space-y-6">
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Full Student Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-indigo-500 focus:bg-white outline-none transition-all font-bold text-slate-700"
                    placeholder="Enter Student Name..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Age</label>
                    <input 
                      type="number" 
                      required
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                      className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-indigo-500 focus:bg-white outline-none transition-all font-bold text-slate-700"
                      placeholder="Age"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 ml-1">Current Grade</label>
                    <input 
                      type="text" 
                      required
                      value={formData.grade}
                      onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                      className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-indigo-500 focus:bg-white outline-none transition-all font-bold text-slate-700"
                      placeholder="e.g. B+"
                    />
                  </div>
                </div>

                <div className="pt-4 flex gap-4">
                  <button 
                    type="button"
                    onClick={handleCloseModal}
                    className="flex-1 px-5 py-4 border-2 border-slate-200 text-slate-500 font-black rounded-xl hover:bg-slate-50 transition-all uppercase tracking-tighter"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 px-5 py-4 bg-indigo-600 text-white font-black rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 uppercase tracking-tighter"
                  >
                    {editingStudent ? 'Save Update' : 'Commit Data'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Assessment Info Modal */}
      <AnimatePresence>
        {isAssessmentOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAssessmentOpen(false)}
              className="absolute inset-0 bg-indigo-900/80 backdrop-blur-xl"
            />
            <motion.div 
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[85vh] flex flex-col"
            >
              <div className="p-8 bg-indigo-600 text-white flex items-center justify-between sticky top-0 z-10">
                <div className="flex items-center gap-3">
                  <FileText size={32} />
                  <div>
                    <h2 className="text-2xl font-black">Practical Competency</h2>
                    <p className="text-indigo-100 font-medium">Digital Skill Assessment Details</p>
                  </div>
                </div>
                <button onClick={() => setIsAssessmentOpen(false)} className="bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>

              <div className="p-8 overflow-y-auto space-y-8">
                <section>
                  <h3 className="text-xs font-black text-indigo-500 uppercase tracking-widest mb-4">1. Assessment Instructions</h3>
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4 text-slate-700">
                    <p className="font-bold">Learners are required to create a simple RESTful API using Node.js and Express.js.</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        "Install required packages",
                        "Create an Express server",
                        "Implement GET, POST, PUT, DELETE",
                        "Test using Postman/UI",
                        "Upload evidence to LMS"
                      ].map((task, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <Check size={16} className="text-green-500 flex-shrink-0" />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>

                <section>
                  <h3 className="text-xs font-black text-indigo-500 uppercase tracking-widest mb-4">2. Sample API Routes (Implemented)</h3>
                  <div className="space-y-3 font-mono text-sm">
                    <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-xl text-green-700">
                      <span className="font-black">GET /students</span>
                      <span className="opacity-60">Fetch All</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-xl text-blue-700">
                      <span className="font-black">POST /students</span>
                      <span className="opacity-60">Create Record</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-700">
                      <span className="font-black">PUT /students/:id</span>
                      <span className="opacity-60">Update Record</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-xl text-red-700">
                      <span className="font-black">DELETE /students/:id</span>
                      <span className="opacity-60">Delete Record</span>
                    </div>
                  </div>
                </section>

                <section>
                    <h3 className="text-xs font-black text-indigo-500 uppercase tracking-widest mb-4">3. Assessment Rubric</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 border border-slate-100 rounded-xl text-sm">
                            <span className="block font-black text-slate-800 mb-1">Accuracy</span>
                            <p className="text-slate-500">All routes work correctly (Excellent - 5)</p>
                        </div>
                        <div className="p-4 border border-slate-100 rounded-xl text-sm">
                            <span className="block font-black text-slate-800 mb-1">HTTP Methods</span>
                            <p className="text-slate-500">Correct use of all methods (Excellent - 5)</p>
                        </div>
                    </div>
                </section>
              </div>
              
              <div className="p-8 border-t border-slate-100 bg-slate-50 flex justify-end">
                <button 
                  onClick={() => setIsAssessmentOpen(false)}
                  className="px-8 py-3 bg-indigo-600 text-white font-black rounded-xl hover:bg-indigo-700 transition-all uppercase tracking-tighter"
                >
                  Understood
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

