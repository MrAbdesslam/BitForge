import { useState } from 'react'
import styled from 'styled-components'
import { useLanguage } from '../context/LanguageContext'
import { useTheme } from '../context/ThemeContext'

const Nav = styled.nav`
  background: linear-gradient(to right, #1E0EAF, #0B0443);
  padding: 1rem 2rem;
  color: white;
  direction: ${props => props.lang === 'ar' ? 'rtl' : 'ltr'};
  text-align: ${props => props.lang === 'ar' ? 'right' : 'left'};
  position: relative;
  
  @media (max-width: 768px) {
    padding: 1rem;
    padding-top: ${props => props.$menuOpen ? '3.5rem' : '1rem'};
    transition: padding-top 0.3s ease;
  }
`

const NavContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  
  @media (max-width: 768px) {
    flex-wrap: wrap;
  }
`

const Logo = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
  color: white;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  @media (max-width: 768px) {
    order: 0;
  }
  
  img {
    width: 120px;
    height: 40px;
    object-fit: contain;
    margin-right: 12px;
    display: block;
    
    @media (max-width: 768px) {
      width: 100px;
      height: 35px;
      margin-right: 8px;
    }
  }
`

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0.5rem;
  transition: all 0.3s ease;
  
  @media (max-width: 768px) {
    display: block;
    ${props => props.$isOpen ? `
      position: absolute;
      top: 10px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 1000;
    ` : `
      order: 1;
      position: relative;
    `}
  }
`

const NavLinks = styled.div`
  display: flex;
  gap: 2rem;
  align-items: center;
  justify-content: center;
  flex: 1;
  margin: 0 2rem;
  
  @media (max-width: 768px) {
    display: ${props => props.$isOpen ? 'flex' : 'none'};
    flex-direction: column;
    width: 100%;
    margin: 1rem 0 0 0;
    gap: 1rem;
    order: 4;
  }
`

const NavLink = styled.a`
  color: white;
  text-decoration: none;
  font-weight: 500;
  transition: opacity 0.3s;

  &:hover {
    opacity: 0.8;
  }
  
  @media (max-width: 768px) {
    padding: 0.5rem;
    width: 100%;
    text-align: center;
  }
`

const UtilityContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  
  @media (max-width: 768px) {
    order: 2;
  }
`

const ThemeToggleButton = styled.button`
  background: none;
  border: 1px solid white;
  color: white;
  padding: 0.35rem;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  transition: all 0.3s;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    transform: scale(1.1);
  }
  
  @media (max-width: 768px) {
    width: 32px;
    height: 32px;
  }
`

const LanguageContainer = styled.div`
  position: relative;
`

const LanguageButton = styled.button`
  background: none;
  border: 1px solid white;
  color: white;
  padding: 0.25rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
  }
  
  @media (max-width: 768px) {
    padding: 0.25rem 0.75rem;
    font-size: 0.85rem;
  }
`

const LanguageDropdown = styled.div`
  position: absolute;
  top: 100%;
  ${props => props.lang === 'ar' ? 'left: 0;' : 'right: 0;'}
  margin-top: 0.5rem;
  background: white;
  border-radius: 4px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  display: ${props => props.isOpen ? 'block' : 'none'};
  min-width: 120px;
  z-index: 1000;
`

const LanguageOption = styled.button`
  display: block;
  width: 100%;
  padding: 0.5rem 1rem;
  text-align: left;
  border: none;
  background: none;
  color: #333;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #f5f5f5;
  }
`

const ChevronIcon = styled.span`
  border: solid white;
  border-width: 0 2px 2px 0;
  display: inline-block;
  padding: 3px;
  transform: ${props => props.isOpen ? 'rotate(-135deg)' : 'rotate(45deg)'};
  transition: transform 0.2s;
`

const Hamburger = styled.div`
  width: 25px;
  height: 2px;
  background: white;
  position: relative;
  transition: all 0.3s ease;
  
  &::before,
  &::after {
    content: '';
    position: absolute;
    width: 25px;
    height: 2px;
    background: white;
    transition: all 0.3s ease;
  }
  
  &::before {
    top: -8px;
  }
  
  &::after {
    top: 8px;
  }
  
  ${props => props.$isOpen && `
    background: transparent;
    
    &::before {
      transform: rotate(45deg);
      top: 0;
    }
    
    &::after {
      transform: rotate(-45deg);
      top: 0;
    }
  `}
`

// Sun icon for light mode
const SunIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5"/>
    <line x1="12" y1="1" x2="12" y2="3"/>
    <line x1="12" y1="21" x2="12" y2="23"/>
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
    <line x1="1" y1="12" x2="3" y2="12"/>
    <line x1="21" y1="12" x2="23" y2="12"/>
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
  </svg>
)

// Moon icon for dark mode
const MoonIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
  </svg>
)

function Navbar() {
  const { language, changeLanguage, t } = useLanguage()
  const { isDark, toggleTheme } = useTheme()
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'fr', name: 'Français' },
    { code: 'ar', name: 'العربية' }
  ]

  const handleLanguageChange = (langCode) => {
    changeLanguage(langCode)
    setIsLanguageDropdownOpen(false)
  }

  return (
    <Nav lang={language} $menuOpen={isMobileMenuOpen}>
      <NavContainer>
        <Logo>
          <img 
            src="png.png" 
            alt="BitForge Logo"
          />
        </Logo>

        <MobileMenuButton 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          $isOpen={isMobileMenuOpen}
        >
          <Hamburger $isOpen={isMobileMenuOpen} />
        </MobileMenuButton>

        <NavLinks $isOpen={isMobileMenuOpen}>
          <NavLink href="#home" onClick={() => setIsMobileMenuOpen(false)}>{t.home}</NavLink>
          <NavLink href="#team" onClick={() => setIsMobileMenuOpen(false)}>{t.team}</NavLink>
          <NavLink href="#projects" onClick={() => setIsMobileMenuOpen(false)}>{t.projects}</NavLink>
          <NavLink href="#contact" onClick={() => setIsMobileMenuOpen(false)}>{t.contact}</NavLink>
        </NavLinks>

        <UtilityContainer>
          <ThemeToggleButton 
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </ThemeToggleButton>

          <LanguageContainer>
            <LanguageButton onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}>
              {language.toUpperCase()}
              <ChevronIcon isOpen={isLanguageDropdownOpen} />
            </LanguageButton>

            <LanguageDropdown 
              isOpen={isLanguageDropdownOpen} 
              lang={language}
            >
              {languages.map(lang => (
                <LanguageOption 
                  key={lang.code}
                  onClick={() => handleLanguageChange(lang.code)}
                >
                  {lang.name}
                </LanguageOption>
              ))}
            </LanguageDropdown>
          </LanguageContainer>
        </UtilityContainer>
      </NavContainer>
    </Nav>
  )
}

export default Navbar