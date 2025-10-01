"use client"

import { useState, useEffect } from "react"
import { StudyRoutine, RoutineProgress } from "@/types"

interface ReportViewerProps {
  routine: StudyRoutine
  onBack: () => void
}

export default function ReportViewer({ routine, onBack }: ReportViewerProps) {
  const [progress, setProgress] = useState<RoutineProgress | null>(null)

  useEffect(() => {
    const saved = localStorage.getItem(`progress-${routine.id}`)
    if (saved) {
      const parsed = JSON.parse(saved)
      parsed.dailyProgress = parsed.dailyProgress.map((day: any) => ({
        ...day,
        date: new Date(day.date),
      }))
      setProgress(parsed)
    }
  }, [routine.id])

  if (!progress) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Report for {routine.name}
          </h2>
          <button
            onClick={onBack}
            className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 transition-colors"
          >
            Back to Home
          </button>
        </div>
        <div className="bg-white p-8 rounded-lg shadow-sm border text-center">
          <p className="text-gray-600">
            No progress data available for this routine.
          </p>
        </div>
      </div>
    )
  }

  // Calculate statistics
  const getSubjectStats = () => {
    const stats: {
      [key: string]: { completed: number; total: number; percentage: number }
    } = {}

    routine.subjects.forEach((subject) => {
      const completed = progress.dailyProgress.filter(
        (day) => day.subjects[subject.name]
      ).length
      const total = progress.dailyProgress.length
      stats[subject.name] = {
        completed,
        total,
        percentage: (completed / total) * 100,
      }
    })

    return stats
  }

  const getDailyCompletionRate = () => {
    return progress.dailyProgress.map((day) => {
      const completed = Object.values(day.subjects).filter(Boolean).length
      const total = Object.keys(day.subjects).length
      return {
        day: day.day,
        date: day.date,
        completionRate: (completed / total) * 100,
        completed,
        total,
      }
    })
  }

  const getOverallStats = () => {
    let totalCompleted = 0
    let totalTasks = 0

    progress.dailyProgress.forEach((day) => {
      Object.values(day.subjects).forEach((completed) => {
        if (completed) totalCompleted++
        totalTasks++
      })
    })

    return {
      totalCompleted,
      totalTasks,
      overallPercentage: (totalCompleted / totalTasks) * 100,
      averageDailyCompletion: totalCompleted / progress.dailyProgress.length,
    }
  }

  const subjectStats = getSubjectStats()
  const dailyRates = getDailyCompletionRate()
  const overallStats = getOverallStats()

  const exportReport = () => {
    const reportData = {
      routine: routine.name,
      duration: routine.duration,
      subjects: routine.subjects,
      overallStats,
      subjectStats,
      dailyRates,
      generatedAt: new Date().toISOString(),
    }

    const blob = new Blob([JSON.stringify(reportData, null, 2)], {
      type: "application/json",
    })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${routine.name.replace(/\s+/g, "_")}_report.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Report: {routine.name}
          </h2>
          <p className="text-gray-600">
            {routine.duration} days • {routine.subjects.length} subjects
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={exportReport}
            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
          >
            Export Report
          </button>
          <button
            onClick={onBack}
            className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>

      {/* Overall Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Overall Progress
          </h3>
          <div className="text-3xl font-bold text-blue-600">
            {Math.round(overallStats.overallPercentage)}%
          </div>
          <p className="text-sm text-gray-600">
            {overallStats.totalCompleted} / {overallStats.totalTasks} tasks
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Days Completed
          </h3>
          <div className="text-3xl font-bold text-green-600">
            {dailyRates.filter((d) => d.completionRate === 100).length}
          </div>
          <p className="text-sm text-gray-600">
            out of {routine.duration} days
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Best Subject
          </h3>
          <div className="text-xl font-bold text-purple-600">
            {
              Object.entries(subjectStats).reduce(
                (best, [name, stats]) =>
                  stats.percentage > best.percentage
                    ? { name, percentage: stats.percentage }
                    : best,
                { name: "N/A", percentage: 0 }
              ).name
            }
          </div>
          <p className="text-sm text-gray-600">
            {Math.round(
              Object.entries(subjectStats).reduce(
                (best, [name, stats]) =>
                  stats.percentage > best.percentage
                    ? { name, percentage: stats.percentage }
                    : best,
                { name: "N/A", percentage: 0 }
              ).percentage
            )}
            % completion
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Average Daily
          </h3>
          <div className="text-3xl font-bold text-orange-600">
            {Math.round(overallStats.averageDailyCompletion)}
          </div>
          <p className="text-sm text-gray-600">tasks per day</p>
        </div>
      </div>

      {/* Subject Performance */}
      <div className="bg-white p-6 rounded-lg shadow-sm border mb-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">
          Subject Performance
        </h3>
        <div className="space-y-4">
          {routine.subjects.map((subject) => {
            const stats = subjectStats[subject.name]
            return (
              <div
                key={subject.name}
                className="flex items-center justify-between"
              >
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-gray-900">
                      {subject.name}
                    </span>
                    <span className="text-sm text-gray-600">
                      {stats.completed} / {stats.total} (
                      {Math.round(stats.percentage)}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-blue-600 h-3 rounded-full transition-all"
                      style={{ width: `${stats.percentage}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Daily Progress Chart */}
      <div className="bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">
          Daily Progress
        </h3>
        <div className="overflow-x-auto">
          <div className="flex items-end space-x-2 min-w-full h-64 pb-4">
            {dailyRates.map((day) => (
              <div key={day.day} className="flex-1 flex flex-col items-center">
                <div
                  className="bg-blue-600 w-full rounded-t transition-all min-w-6"
                  style={{
                    height: `${Math.max(day.completionRate * 2, 4)}px`,
                    maxHeight: "200px",
                  }}
                  title={`Day ${day.day}: ${Math.round(day.completionRate)}%`}
                ></div>
                <div className="mt-2 text-xs text-gray-600 text-center">
                  <div>Day {day.day}</div>
                  <div>{Math.round(day.completionRate)}%</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
