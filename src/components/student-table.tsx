'use client'

import students from '@/data/students.json'

import {
  Pencil,
  Trash2,
} from 'lucide-react'

import StudentForm from './student-form'

export default function StudentTable() {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-bold text-slate-800">
            Data Siswa
          </h3>

          <p className="text-sm text-slate-500">
            Daftar siswa terbaru
          </p>
        </div>

        <StudentForm />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px]">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3">Nama</th>
              <th className="text-left py-3">Kelas</th>
              <th className="text-left py-3">Nilai</th>
              <th className="text-left py-3">Status</th>
              <th className="text-right py-3">Aksi</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr
                key={student.id}
                className="border-b hover:bg-slate-50"
              >
                <td className="py-4 font-medium">
                  {student.name}
                </td>

                <td>{student.class}</td>

                <td>{student.score}</td>

                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      student.status === 'Aktif'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {student.status}
                  </span>
                </td>

                <td>
                  <div className="flex justify-end gap-2">
                    <button className="p-2 rounded-lg border hover:bg-slate-100">
                      <Pencil size={16} />
                    </button>

                    <button className="p-2 rounded-lg bg-red-500 text-white hover:bg-red-600">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}