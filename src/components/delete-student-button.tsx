'use client'

import { useState } from 'react'

import {
  Trash2,
  X,
} from 'lucide-react'

export default function DeleteStudentButton() {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Button */}
      <button
        onClick={() => setOpen(true)}
        className="p-2 rounded-lg bg-red-500 text-white hover:bg-red-600"
      >
        <Trash2 size={16} />
      </button>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-lg">
            {/* Header */}
            <div className="flex items-center justify-between border-b px-6 py-4">
              <h2 className="text-lg font-bold text-red-500">
                Hapus Siswa
              </h2>

              <button
                onClick={() => setOpen(false)}
                className="p-2 hover:bg-slate-100 rounded-lg"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6">
              <p className="text-slate-600">
                Apakah kamu yakin ingin menghapus data siswa ini?
              </p>
            </div>

            {/* Footer */}
            <div className="border-t px-6 py-4 flex justify-end gap-3">
              <button
                onClick={() => setOpen(false)}
                className="px-4 py-2 rounded-xl border hover:bg-slate-100"
              >
                Batal
              </button>

              <button className="px-4 py-2 rounded-xl bg-red-500 text-white hover:bg-red-600">
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}