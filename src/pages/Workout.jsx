import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store/useStore'
import ExerciseModal from '../components/ExerciseModal' 

export default function Workout() {
  const navigate = useNavigate()
  const [isModalOpen, setIsModalOpen] = useState(false)

  const { 
    activeWorkout, 
    addExerciseToWorkout, 
    addSetToExercise, 
    toggleSetInExercise, 
    updateSetValues,
    updateExerciseNotes,
    clearWorkout
  } = useStore()

  const handleTerminar = () => {
    alert('¡Entrenamiento finalizado y guardado de forma local!')
    clearWorkout() // Limpiamos la pantalla actual
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] p-6 text-white">
      <div className="max-w-md mx-auto w-full">
        {/* Cabecera */}
        <header className="flex justify-between items-center mb-6">
          <button onClick={() => navigate('/dashboard')} className="text-[#666] hover:text-white transition-colors">
            ← Volver
          </button>
          <h1 className="font-bold text-lg">Entrenamiento</h1>
          <button 
            onClick={handleTerminar}
            disabled={activeWorkout.length === 0}
            className="text-[#FF5C1A] disabled:text-[#333] font-bold text-sm transition-colors"
          >
            Terminar
          </button>
        </header>

        {activeWorkout.length === 0 && (
          <div className="text-center py-12 bg-[#141414] border border-[#2A2A2A] rounded-2xl p-6 mb-6">
            <p className="text-[#666] text-sm mb-4">No hay ejercicios en tu rutina de hoy.</p>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-[#FF5C1A] text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-[#e04d0f] transition-colors"
            >
              + Agregar primer ejercicio
            </button>
          </div>
        )}

        {activeWorkout.map((exercise) => (
          <div key={exercise.uniqueId} className="bg-[#141414] border border-[#2A2A2A] rounded-2xl p-5 mb-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-xl font-bold text-white">{exercise.name}</h2>
                <span className="text-[10px] text-[#FF5C1A] font-extrabold bg-[#FF5C1A]/10 px-2 py-0.5 rounded-md mt-1 inline-block uppercase tracking-wider">
                  {exercise.muscle}
                </span>
              </div>
            </div>
            
            {/* Columnas */}
            <div className="grid grid-cols-4 gap-2 mb-2 text-center text-xs font-semibold text-[#666] uppercase tracking-wider">
              <div>Serie</div>
              <div>Kg</div>
              <div>Reps</div>
              <div>✓</div>
            </div>

            {/* Listado de Series */}
            <div className="flex flex-col gap-2 mb-4">
              {exercise.sets.map((set, index) => (
                <div 
                  key={set.id} 
                  className={`grid grid-cols-4 gap-2 items-center text-center p-2 rounded-lg transition-colors ${
                    set.done ? 'bg-[#FF5C1A]/10' : 'bg-[#1E1E1E]'
                  }`}
                >
                  <div className="text-[#666] font-bold">{index + 1}</div>
                  <input 
                    type="number" 
                    placeholder="0" 
                    value={set.kg}
                    onChange={(e) => updateSetValues(exercise.uniqueId, set.id, 'kg', e.target.value)}
                    className="bg-transparent text-white text-center font-bold outline-none border-b border-[#2A2A2A] focus:border-[#FF5C1A]"
                  />
                  <input 
                    type="number" 
                    placeholder="0" 
                    value={set.reps}
                    onChange={(e) => updateSetValues(exercise.uniqueId, set.id, 'reps', e.target.value)}
                    className="bg-transparent text-white text-center font-bold outline-none border-b border-[#2A2A2A] focus:border-[#FF5C1A]"
                  />
                  <button 
                    onClick={() => toggleSetInExercise(exercise.uniqueId, set.id)}
                    className={`w-8 h-8 mx-auto rounded-md flex items-center justify-center transition-colors ${
                      set.done ? 'bg-[#FF5C1A] text-white' : 'bg-[#2A2A2A] text-transparent hover:bg-[#333]'
                    }`}
                  >
                    ✓
                  </button>
                </div>
              ))}
            </div>

            <button 
              onClick={() => addSetToExercise(exercise.uniqueId)} 
              className="text-[#FF5C1A] text-xs font-bold w-full text-center py-2 bg-[#FF5C1A]/10 rounded-lg hover:bg-[#FF5C1A]/20 transition-colors mb-4"
            >
              + Agregar Serie
            </button>

            {/* Notas individuales por cada ejercicio */}
            <div className="border-t border-[#2A2A2A] pt-4">
              <textarea 
                value={exercise.notes}
                onChange={(e) => updateExerciseNotes(exercise.uniqueId, e.target.value)}
                placeholder="Observaciones para este ejercicio..."
                className="w-full bg-[#1E1E1E] text-white text-xs rounded-lg p-3 outline-none border border-[#2A2A2A] focus:border-[#FF5C1A] resize-none h-16"
              />
            </div>
          </div>
        ))}

        {/* Botón flotante al final (solo aparece si ya hay al menos un ejercicio) */}
        {activeWorkout.length > 0 && (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="w-full bg-[#1E1E1E] border border-dashed border-[#444] text-[#888] font-bold py-4 rounded-2xl hover:text-white hover:border-[#FF5C1A] hover:bg-[#141414] transition-all"
          >
            + Agregar otro ejercicio
          </button>
        )}
        
      </div>

      {/* Modal buscador */}
      <ExerciseModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAdd={(ejercicio) => addExerciseToWorkout(ejercicio)}
      />
    </div>
  )
}