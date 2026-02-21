import styled from 'styled-components'
import Navbar from './components/Navbar'
import Home from './components/Home'
import TeamSection from './components/TeamSection'
import ProjectsGrid from './components/ProjectsGrid'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'
import { LanguageProvider, useLanguage } from './context/LanguageContext'
import { ThemeProvider, useTheme } from './context/ThemeContext'

const MainContainer = styled.main`
  width: 100%;
  height: 100v;
  margin: 0;
  padding: 0;
  direction: ${props => props.dir};
  text-align: ${props => props.dir === 'rtl' ? 'right' : 'left'};
  background-color: ${props => props.theme.primaryBg};
  color: ${props => props.theme.primaryText};
  transition: background-color 0.3s ease, color 0.3s ease;
`

function AppContent() {
  const { language } = useLanguage()
  const { theme } = useTheme()
  const dir = language === 'ar' ? 'rtl' : 'ltr'

  return (
    <>
      <Navbar />
      <MainContainer dir={dir} theme={theme}>
        <Home />
        <TeamSection />
        <ProjectsGrid />
        <ContactForm />
      </MainContainer>
      <Footer />
    </>
  )
}

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  )
}

export default App