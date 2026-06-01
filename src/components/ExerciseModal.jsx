import { useState } from 'react'

// Una pequeña base de datos de prueba
const EXERCISE_DB = [
  { id: 1, name: 'Press de Banca', muscle: 'Pecho' },
  { id: 2, name: 'Sentadilla Libre', muscle: 'Pierna' },
  { id: 3, name: 'Dominadas', muscle: 'Espalda' },
  { id: 4, name: 'Press Militar', muscle: 'Hombro' },
  { id: 5, name: 'Curl de Bíceps', muscle: 'Brazo' },
  { id: 6, name: 'Peso Muerto Rumaño', muscle: 'Pierna' },
]

export default function ExerciseModal({ isOpen, onClose, onAdd }) {
  const [search, setSearch] = useState('')

  if (!isOpen) return null

  // Filtramos la lista según lo que el usuario escriba
  const filtered = EXERCISE_DB.filter(ex => 
    ex.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="fixed inset-0 bg-black/80 flex items-end justify-center z-50 sm:items-center sm:p-4">
      <div className="bg-[#141414] w-full max-w-md rounded-t-3xl sm:rounded-3xl p-6 border border-[#2A2A2A] h-[70vh] sm:h-auto flex flex-col">
        {/* Cabecera del modal */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-white">Agregar Ejercicio</h2>
          <button onClick={onClose} className="text-[#666] hover:text-[#FF5C1A] text-3xl leading-none transition-colors">
            &times;
          </button>
        </div>
        
        {/* Buscador */}
        <input 
          type="text" 
          placeholder="Buscar ejercicio..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-[#1E1E1E] text-white rounded-xl px-4 py-3 outline-none border border-[#2A2A2A] focus:border-[#FF5C1A] mb-4 transition-colors"
        />
        
        {/* Lista de resultados */}
        <div className="overflow-y-auto flex-1 flex flex-col gap-2 pr-2">
          {filtered.map(ex => (
            <button 
              key={ex.id}
              onClick={() => { 
                onAdd(ex)
                onClose() 
              }}
              className="flex justify-between items-center p-4 rounded-xl bg-[#1E1E1E] hover:border-[#FF5C1A] border border-transparent transition-colors text-left"
            >
              <span className="text-white font-semibold">{ex.name}</span>
              <span className="text-xs font-bold text-[#FF5C1A] bg-[#FF5C1A]/10 px-2 py-1 rounded-md">
                {ex.muscle}
              </span>
            </button>
          ))}
          {filtered.length === 0 && (
            <p className="text-center text-[#666] py-4 text-sm">No se encontraron ejercicios</p>
          )}
        </div>
      </div>
    </div>
  )
}