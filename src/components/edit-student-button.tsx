'use client'

import { useState } from 'react'

import {
  Pencil,
  X,
} from 'lucide-react'

export default function EditStudentButton() {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Button */}
      <button
        onClick={() => setOpen(true)}
        className="p-2 rounded-lg border hover:bg-slate-100"
      >
        <Pencil size={16} />
      </button>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-md rounded-2xl shadow-lg">
            {/* Header */}
            <div className="flex items-center justify-between border-b px-6 py-4">
              <h2 className="text-lg font-bold">
                Edit Siswa
              </h2>

              <button
                onClick={() => setOpen(false)}
                className="p-2 hover:bg-slate-100 rounded-lg"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-4">
              <input
                type="text"
                defaultValue="Ahmad Rizki"
                className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="text"
                defaultValue="XI RPL 1"
                className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="number"
                defaultValue="90"
                className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />

              <select className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500">
                <option>Aktif</option>
                <option>Tidak Aktif</option>
              </select>
            </div>

            {/* Footer */}
            <div className="border-t px-6 py-4 flex justify-end gap-3">
              <button
                onClick={() => setOpen(false)}
                className="px-4 py-2 rounded-xl border hover:bg-slate-100"
              >
                Batal
              </button>

              <button className="px-4 py-2 rounded-xl bg-orange-500 text-white hover:bg-orange-600">
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}