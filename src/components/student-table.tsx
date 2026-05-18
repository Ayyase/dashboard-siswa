'use client'

import students from '@/data/students.json'

import StudentForm from './student-form'
import EditStudentButton from './edit-student-button'
import DeleteStudentButton from './delete-student-button'

export default function StudentTable() {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-bold text-slate-800">
            Data Siswa
          </h3>

          <p className="text-sm text-slate-500">
            Daftar siswa terbaru
          </p>
        </div>

        {/* Button Tambah */}
        <StudentForm />
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px]">
          <thead>
            <tr className="border-b">
              <th className="text-left py-3 font-semibold">
                Nama
              </th>

              <th className="text-left py-3 font-semibold">
                Kelas
              </th>

              <th className="text-left py-3 font-semibold">
                Nilai
              </th>

              <th className="text-left py-3 font-semibold">
                Status
              </th>

              <th className="text-right py-3 font-semibold">
                Aksi
              </th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr
                key={student.id}
                className="border-b hover:bg-slate-50 transition"
              >
                {/* Nama */}
                <td className="py-4 font-medium text-slate-800">
                  {student.name}
                </td>

                {/* Kelas */}
                <td className="text-slate-600">
                  {student.class}
                </td>

                {/* Nilai */}
                <td className="text-slate-600">
                  {student.score}
                </td>

                {/* Status */}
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

                {/* Action */}
                <td>
                  <div className="flex justify-end gap-2">
                    {/* Edit */}
                    <EditStudentButton />

                    {/* Delete */}
                    <DeleteStudentButton />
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