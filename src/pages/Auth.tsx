import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { band } from '../data/mock'
import { Logo } from '../components/Logo'
import { Button, Field, Input } from '../components/ui'

/** Login y registro. Por ahora no hay backend: cualquier dato entra a la demo. */
export default function Auth({ mode }: { mode: 'login' | 'registro' }) {
  const navigate = useNavigate()
  const isLogin = mode === 'login'

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <Link to="/"><Logo /></Link>
        <motion.form
          key={mode}
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}
          onSubmit={(e) => { e.preventDefault(); navigate('/app') }}
          className="m-auto w-full max-w-sm space-y-5 py-12"
        >
          <div>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-white">{isLogin ? 'Hola de nuevo' : 'Creá la cuenta de tu banda'}</h1>
            <p className="mt-2 text-zinc-400">{isLogin ? 'Entrá para ver la agenda, el disco y todo lo demás.' : 'Gratis. Sin tarjeta. En un minuto.'}</p>
          </div>
          {!isLogin && <Field label="Nombre de la banda"><Input name="band" required placeholder="Jakks" autoComplete="organization" /></Field>}
          {!isLogin && <Field label="Tu nombre"><Input name="name" required placeholder="Tomás Rey" autoComplete="name" /></Field>}
          <Field label="Email"><Input name="email" type="email" required placeholder="vos@banda.com" autoComplete="email" /></Field>
          <Field label="Contraseña"><Input name="password" type="password" required minLength={6} placeholder="••••••••" autoComplete={isLogin ? 'current-password' : 'new-password'} /></Field>
          {isLogin && (
            <label className="flex items-center gap-2 text-[13px] text-zinc-400">
              <input type="checkbox" className="size-4 rounded accent-fuchsia-500" defaultChecked />Recordarme
            </label>
          )}
          <Button type="submit" variant="primary" size="lg" className="w-full">{isLogin ? 'Entrar' : 'Crear cuenta'}<ArrowRight className="size-4" /></Button>
          <p className="text-center text-[13.5px] text-zinc-500">
            {isLogin ? '¿No tenés cuenta? ' : '¿Ya tenés cuenta? '}
            <Link to={isLogin ? '/registro' : '/login'} className="font-medium text-brand-400 hover:text-brand-300">{isLogin ? 'Creá una' : 'Entrá'}</Link>
          </p>
        </motion.form>
        <p className="text-[12px] text-zinc-600">Demo: cualquier email y contraseña te llevan adentro.</p>
      </div>

      <div className="relative hidden overflow-hidden lg:block">
        <img src={band.cover} alt="" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-600/70 via-flare-500/40 to-ember-400/30 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent" />
        <div className="absolute inset-x-12 bottom-12">
          <p className="font-display text-4xl font-semibold leading-tight tracking-tight text-white">“Dejamos de perder fechas en el grupo de WhatsApp.”</p>
          <p className="mt-4 text-zinc-300">{band.name} · {band.city}</p>
        </div>
      </div>
    </div>
  )
}
