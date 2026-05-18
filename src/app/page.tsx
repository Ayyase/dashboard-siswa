import Sidebar from '../components/sidebar'
import Header from '../components/header'
import StatsCard from '../components/stats-card'
import StudentTable from '../components/student-table'

import {
  Users,
  GraduationCap,
  BookOpen,
  Bell,
} from 'lucide-react'

export default function Home() {
  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <main className="flex-1">
        <Header />

        <div className="p-4 md:p-8 space-y-8">
          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <StatsCard
              title="Total Siswa"
              value="1,250"
              icon={<Users className="text-blue-600" />}
            />

            <StatsCard
              title="Siswa Aktif"
              value="1,180"
              icon={<GraduationCap className="text-emerald-600" />}
            />

            <StatsCard
              title="Rata-rata Nilai"
              value="88"
              icon={<BookOpen className="text-orange-500" />}
            />

            <StatsCard
              title="Pengumuman"
              value="12"
              icon={<Bell className="text-red-500" />}
            />
          </div>

          {/* Table */}
          <StudentTable />
        </div>
      </main>
    </div>
  )
}