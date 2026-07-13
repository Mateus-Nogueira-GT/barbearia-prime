import { useState } from 'react'
import { business, whatsappUrl } from '../data/business'

const navigation = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'A barbearia', href: '#sobre' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Dúvidas', href: '#duvidas' },
  { label: 'Localização', href: '#localizacao' },
]

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const closeMenu = () => setIsMenuOpen(false)
  const [brandPrefix, ...brandSuffix] = business.name.split(' ')

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#inicio" aria-label={`${business.name} — início`}>
          <span className="brand-mark" aria-hidden="true">P</span>
          <span className="brand-name"><strong>{brandPrefix}</strong><span>{brandSuffix.join(' ')}</span></span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation"
          aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          <span /><span />
        </button>

        <nav id="main-navigation" className={`main-navigation ${isMenuOpen ? 'is-open' : ''}`} aria-label="Navegação principal">
          <ul>
            {navigation.map((item) => (
              <li key={item.href}><a href={item.href} onClick={closeMenu}>{item.label}</a></li>
            ))}
          </ul>
          <a className="button button-small" href={whatsappUrl} target="_blank" rel="noreferrer" onClick={closeMenu}>
            Agendar horário
          </a>
        </nav>
      </div>
    </header>
  )
}
