'use client'

import { Search, Menu } from 'lucide-react'

export default function Header() {
  return (
    <header className="bg-white border-b px-4 md:px-8 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <button className="md:hidden">
          <Menu />
        </button>

        <div>
          <h2 className="text-xl font-bold text-slate-800">
            Dashboard Siswa
          </h2>

          <p className="text-sm text-slate-500">
            Monitoring data siswa sekolah
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center bg-slate-100 px-3 py-2 rounded-lg gap-2">
          <Search size={18} className="text-slate-500" />

          <input
            type="text"
            placeholder="Cari siswa..."
            className="bg-transparent outline-none text-sm"
          />
        </div>

        <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
          A
        </div>
      </div>
    </header>
  )
}