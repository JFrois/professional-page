import profile from '../data/profile.json'
import { useLanguage } from '../hooks/useLanguage.js'

export default function Footer() {
  const { localize } = useLanguage()

  return (
    <footer className="container site-footer">
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <p>{localize(profile.location)}</p>
    </footer>
  )
}
