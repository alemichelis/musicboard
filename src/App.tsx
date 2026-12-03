import { Link, Navigate, Route, Routes, useParams } from 'react-router-dom'
import { band } from './data/mock'
import { AppShell } from './components/AppShell'
import { Logo } from './components/Logo'
import { PublicProfile } from './components/PublicProfile'
import { buttonClass } from './components/ui'
import Landing from './pages/Landing'
import Auth from './pages/Auth'
import Resumen from './pages/Resumen'
import Agenda from './pages/Agenda'
import Discografia from './pages/Discografia'
import Media from './pages/Media'
import Redes from './pages/Redes'
import Perfil from './pages/Perfil'
import Escena from './pages/Escena'
import Equipo from './pages/Equipo'

function PublicPage() {
  const { handle } = useParams()
  if (handle !== band.handle) return <NotFound />
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:py-10">
      <div className="mb-6 flex items-center justify-between">
        <Link to="/"><Logo /></Link>
        <Link to="/registro" className={buttonClass('secondary', 'sm')}>Creá el perfil de tu banda</Link>
      </div>
      <PublicProfile data={{
        name: band.name, city: band.city, bio: band.bio, genres: band.genres, cover: band.cover,
        avatar: band.avatar, views: band.profileViews, members: band.members,
      }} />
    </div>
  )
}

function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="font-display text-7xl font-semibold text-gradient">404</p>
        <p className="mt-3 text-zinc-400">Esta página no existe.</p>
        <Link to="/" className={buttonClass('secondary', 'md', 'mt-6')}>Volver al inicio</Link>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Auth mode="login" />} />
      <Route path="/registro" element={<Auth mode="registro" />} />
      <Route path="/b/:handle" element={<PublicPage />} />
      <Route path="/app" element={<AppShell />}>
        <Route index element={<Resumen />} />
        <Route path="agenda" element={<Agenda />} />
        <Route path="discografia" element={<Discografia />} />
        <Route path="media" element={<Media />} />
        <Route path="redes" element={<Redes />} />
        <Route path="perfil" element={<Perfil />} />
        <Route path="escena" element={<Navigate to="bandas" replace />} />
        <Route path="escena/:tipo" element={<Escena />} />
        <Route path="equipo" element={<Equipo />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
