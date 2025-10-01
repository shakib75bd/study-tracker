"use client"

import { useState, useEffect } from "react"
import { StudyRoutine } from "@/types"
import RoutineList from "@/components/RoutineList"
import CreateRoutineForm from "@/components/CreateRoutineForm"
import ProgressTracker from "@/components/ProgressTracker"
import ReportViewer from "@/components/ReportViewer"

type ViewType = "home" | "create" | "progress" | "report"

export default function Home() {
  const [currentView, setCurrentView] = useState<ViewType>("home")
  const [selectedRoutine, setSelectedRoutine] = useState<StudyRoutine | null>(
    null
  )
  const [routines, setRoutines] = useState<StudyRoutine[]>([])

  useEffect(() => {
    const saved = localStorage.getItem("study-routines")
    if (saved) {
      const parsed = JSON.parse(saved)
      const routinesWithDates = parsed.map((routine: any) => ({
        ...routine,
        startDate: new Date(routine.startDate),
        created: new Date(routine.created),
      }))
      setRoutines(routinesWithDates)
    }
  }, [])

  const saveRoutines = (newRoutines: StudyRoutine[]) => {
    setRoutines(newRoutines)
    localStorage.setItem("study-routines", JSON.stringify(newRoutines))
  }

  const handleCreateRoutine = (newRoutine: StudyRoutine) => {
    const updatedRoutines = [...routines, newRoutine]
    saveRoutines(updatedRoutines)
    setCurrentView("home")
  }

  const handleSelectRoutine = (routine: StudyRoutine) => {
    setSelectedRoutine(routine)
    setCurrentView("progress")
  }

  const handleViewReport = (routine: StudyRoutine) => {
    setSelectedRoutine(routine)
    setCurrentView("report")
  }

  const handleBackToHome = () => {
    setCurrentView("home")
    setSelectedRoutine(null)
  }

  return (
    <div className="bg-gray-50 p-4 md:p-8">
      {currentView === "home" && (
        <RoutineList
          onSelectRoutine={handleSelectRoutine}
          onViewReport={handleViewReport}
          onCreateNew={() => setCurrentView("create")}
        />
      )}

      {currentView === "create" && (
        <CreateRoutineForm
          onCreateRoutine={handleCreateRoutine}
          onCancel={handleBackToHome}
        />
      )}

      {currentView === "progress" && selectedRoutine && (
        <ProgressTracker routine={selectedRoutine} onBack={handleBackToHome} />
      )}

      {currentView === "report" && selectedRoutine && (
        <ReportViewer routine={selectedRoutine} onBack={handleBackToHome} />
      )}
    </div>
  )
}
