'use client'

import {
  LayoutDashboard,
  Users,
  BookOpen,
  Bell,
  Settings,
} from 'lucide-react'

export default function Sidebar() {
  return (
    <aside className="hidden md:flex w-64 bg-slate-900 text-white flex-col p-6">
      <div className="mb-10">
        <h1 className="text-2xl font-bold">EduDashboard</h1>

        <p className="text-slate-400 text-sm mt-1">
          Dashboard Siswa
        </p>
      </div>

      <nav className="space-y-2">
        <SidebarItem
          icon={<LayoutDashboard size={18} />}
          label="Dashboard"
          active
        />

        <SidebarItem
          icon={<Users size={18} />}
          label="Siswa"
        />

        <SidebarItem
          icon={<BookOpen size={18} />}
          label="Nilai"
        />

        <SidebarItem
          icon={<Bell size={18} />}
          label="Pengumuman"
        />

        <SidebarItem
          icon={<Settings size={18} />}
          label="Pengaturan"
        />
      </nav>
    </aside>
  )
}

function SidebarItem({
  icon,
  label,
  active = false,
}: {
  icon: React.ReactNode
  label: string
  active?: boolean
}) {
  return (
    <button
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${
        active
          ? 'bg-blue-600 text-white'
          : 'text-slate-300 hover:bg-slate-800'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  )
}