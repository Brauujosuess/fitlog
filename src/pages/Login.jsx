import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [telefono, setTelefono] = useState('')
  // Agregamos el estado para el nombre
  const [nombre, setNombre] = useState('') 
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate('/dashboard')
  }
  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center px-6">

      {/* Logo */}
      <div className="mb-10 text-center">
        <h1 className="text-5xl font-black text-[#FF5C1A] tracking-widest">FITLOG</h1>
        <p className="text-[#666] text-sm mt-2">Tu entrenamiento, tu progreso</p>
      </div>

      {/* Card */}
      <div className="w-full max-w-sm bg-[#141414] border border-[#2A2A2A] rounded-2xl p-6">

        {/* Tabs */}
        <div className="flex bg-[#1E1E1E] rounded-xl p-1 mb-6">
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
              isLogin ? 'bg-[#FF5C1A] text-white' : 'text-[#666]'
            }`}
          >
            Iniciar sesión
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
              !isLogin ? 'bg-[#FF5C1A] text-white' : 'text-[#666]'
            }`}
          >
            Registrarse
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          
          {/* Campo Nombre: Solo se muestra si NO es login */}
          {!isLogin && (
            <div>
              <label className="text-xs text-[#666] font-semibold uppercase tracking-wider">
                Nombre
              </label>
              <input
                type="text"
                value={nombre}
                onChange={e => setNombre(e.target.value)}
                placeholder="Tu nombre completo"
                className="w-full mt-1 bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#FF5C1A] transition-colors"
              />
            </div>
          )}

          {/* Campo Correo: Se muestra siempre */}
          <div>
            <label className="text-xs text-[#666] font-semibold uppercase tracking-wider">
              Correo
            </label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="tu@correo.com"
              className="w-full mt-1 bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#FF5C1A] transition-colors"
            />
          </div>

          {/* Campo Teléfono: Solo se muestra si NO es login */}
          {!isLogin && (
            <div>
              <label className="text-xs text-[#666] font-semibold uppercase tracking-wider">
                Teléfono
              </label>
              <input
                type="tel"
                value={telefono}
                onChange={e => setTelefono(e.target.value)}
                placeholder="123-456-7890"
                className="w-full mt-1 bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#FF5C1A] transition-colors"
              />
            </div>
          )}

          {/* Campo Contraseña: Se muestra siempre */}
          <div>
            <label className="text-xs text-[#666] font-semibold uppercase tracking-wider">
              Contraseña
            </label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full mt-1 bg-[#1E1E1E] border border-[#2A2A2A] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#FF5C1A] transition-colors"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#FF5C1A] text-white font-bold py-3 rounded-xl mt-2 hover:bg-[#e04d0f] transition-colors"
          >
            {isLogin ? 'Entrar' : 'Crear cuenta'}
          </button>
        </form>

      </div>

      <p className="text-[#444] text-xs mt-8">v0.1 — Fitlog</p>
    </div>
  )
}