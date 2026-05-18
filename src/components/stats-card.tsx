import React from 'react'

type StatsCardProps = {
  title: string
  value: string
  icon: React.ReactNode
}

export default function StatsCard({
  title,
  value,
  icon,
}: StatsCardProps) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">
            {title}
          </p>

          <h3 className="text-3xl font-bold mt-2 text-slate-800">
            {value}
          </h3>
        </div>

        <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center">
          {icon}
        </div>
      </div>
    </div>
  )
}