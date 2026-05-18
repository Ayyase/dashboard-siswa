'use client'

import { Plus } from 'lucide-react'

export default function StudentForm() {
  return (
    <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition">
      <Plus size={18} />
      Tambah Siswa
    </button>
  )
}