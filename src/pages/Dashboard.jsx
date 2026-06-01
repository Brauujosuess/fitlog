import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store/useStore'
import ExerciseModal from '../components/ExerciseModal'

const SPLIT_OPTIONS = [
  { id: 'arnold', name: 'Arnold Split', desc: 'Pecho/Espalda, Hombros/Brazos, Piernas' },
  { id: 'ppl', name: 'Push/Pull/Legs', desc: 'Empuje, Tracción, Piernas' },
  { id: 'torso_pierna', name: 'Torso/Pierna', desc: 'Alta frecuencia, enfoque balanceado' },
]

export default function Dashboard() {
  const navigate = useNavigate()
  const { 
    activeSplit, 
    setActiveSplit, 
    routinesByDay, 
    addDayToSplit, 
    addExerciseToDay,
    startWorkoutFromDay 
  } = useStore()

  const [selectedDay, setSelectedDay] = useState('1') // Día visualizado actualmente
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleStartWorkout = () => {
    startWorkoutFromDay(selectedDay)
    navigate('/workout')
  }

  // Si no hay split seleccionado, muestra la pantalla de selección
  if (!activeSplit) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex flex-col justify-center p-6 text-white">
        <div className="max-w-md mx-auto w-full">
          <h1 className="text-3xl font-extrabold mb-2 tracking-tight">Elige tu <span className="text-[#FF5C1A]">Split</span></h1>
          <p className="text-[#666] text-sm mb-8">Selecciona la estructura base para organizar tus días de entrenamiento.</p>
          <div className="flex flex-col gap-4">
            {SPLIT_OPTIONS.map((option) => (
              <button
                key={option.id}
                onClick={() => setActiveSplit(option.name)}
                className="w-full text-left bg-[#141414] border border-[#2A2A2A] p-5 rounded-2xl hover:border-[#FF5C1A] transition-all group"
              >
                <h3 className="text-white font-bold text-lg group-hover:text-[#FF5C1A] transition-colors">{option.name}</h3>
                <p className="text-[#666] text-xs mt-1">{option.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const daysAvailable = Object.keys(routinesByDay)
  const currentExercises = routinesByDay[selectedDay] || []

  return (
    <div className="min-h-screen bg-[#0A0A0A] p-6 text-white">
      <div className="max-w-md mx-auto w-full">
        {/* Perfil básico */}
        <header className="flex justify-between items-center mb-8">
          <div>
            <p className="text-[#666] text-xs font-semibold uppercase tracking-wider">Tu Split Activo</p>
            <h1 className="text-2xl font-black text-white">{activeSplit}</h1>
          </div>
          <button 
            onClick={() => setActiveSplit(null)} 
            className="text-xs bg-[#1E1E1E] border border-[#2A2A2A] px-3 py-1.5 rounded-lg text-[#666] hover:text-white transition-colors"
          >
            Cambiar
          </button>
        </header>

        {/* Selector de Días de Entrenamiento */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-none">
          {daysAvailable.map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-5 py-2.5 rounded-xl font-bold text-sm min-w-[90px] transition-all ${
                selectedDay === day 
                  ? 'bg-[#FF5C1A] text-white shadow-lg shadow-[#FF5C1A]/20' 
                  : 'bg-[#141414] border border-[#2A2A2A] text-[#666]'
              }`}
            >
              Día {day}
            </button>
          ))}
          <button
            onClick={addDayToSplit}
            className="px-4 py-2.5 bg-[#1E1E1E] border border-dashed border-[#444] text-[#888] rounded-xl font-bold text-sm hover:text-white hover:border-[#FF5C1A] transition-colors"
          >
            + Añadir Día
          </button>
        </div>

        {/* Vista de ejercicios programados para el Día Seleccionado */}
        <div className="bg-[#141414] border border-[#2A2A2A] rounded-2xl p-5 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-bold text-lg text-white">Ejercicios del Día {selectedDay}</h2>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="text-xs text-[#FF5C1A] bg-[#FF5C1A]/10 px-2.5 py-1.5 rounded-lg font-bold hover:bg-[#FF5C1A]/20 transition-colors"
            >
              + Agregar Ejercicio
            </button>
          </div>

          {currentExercises.length === 0 ? (
            <p className="text-sm text-[#666] py-6 text-center">No has añadido ejercicios a este día todavía.</p>
          ) : (
            <div className="flex flex-col gap-2">
              {currentExercises.map((ex) => (
                <div key={ex.uniqueId} className="flex justify-between items-center bg-[#1E1E1E] p-3 rounded-xl border border-[#2A2A2A]">
                  <span className="text-sm font-semibold text-white">{ex.name}</span>
                  <span className="text-[10px] font-extrabold text-[#FF5C1A] bg-[#FF5C1A]/10 px-2 py-0.5 rounded-md uppercase">
                    {ex.muscle}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Botón para arrancar el entreno en el gym */}
        <button
          onClick={handleStartWorkout}
          disabled={currentExercises.length === 0}
          className="bg-[#FF5C1A] text-white font-bold py-4 px-6 rounded-2xl hover:bg-[#e04d0f] transition-all w-full shadow-lg shadow-[#FF5C1A]/10 disabled:bg-[#141414] disabled:text-[#444] disabled:border disabled:border-[#2A2A2A] disabled:shadow-none"
        >
          {currentExercises.length === 0 ? 'Agrega ejercicios para entrenar' : `⚡ Iniciar Entrenamiento Día ${selectedDay}`}
        </button>
      </div>

      <ExerciseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={(exercise) => addExerciseToDay(selectedDay, exercise)}
      />
    </div>
  )
}