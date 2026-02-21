import styled from 'styled-components'
import { useLanguage } from '../context/LanguageContext'

const ProjectsSection = styled.section`
  width: 100%;
  min-height: 100vh;
  padding: 6rem 1.5rem;
  text-align: center;
  background: linear-gradient(180deg, #FFFFFF 0%, #F6FBFF 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  direction: ${props => props.dir};
`

const Title = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 0.75rem;
  color: #12ADE6;
  font-weight: 700;
  letter-spacing: 0.5px;
`

const Subtitle = styled.p`
  font-size: 1rem;
  color: #6b7280;
  margin-bottom: 3rem;
  font-weight: 400;
`

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
  max-width: 1200px;
  margin-left: auto;
  margin-right: auto;
`

const ProjectCard = styled.div`
  background-color: #fff;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
  }
`

const ProjectContent = styled.div`
  padding: 2.5rem 2rem;

  h3 {
    color: #1a1a2e;
    margin-bottom: 0.75rem;
    font-size: 1.25rem;
    font-weight: 700;
  }

  p {
    color: #6b7280;
    font-size: 0.95rem;
    line-height: 1.6;
    font-weight: 400;
  }
`

function ProjectsGrid() {
  const { t, language } = useLanguage()
  const dir = language === 'ar' ? 'rtl' : 'ltr'

  return (
    <ProjectsSection dir={dir}>
      <Title>{t.projectsTitle}</Title>
      <Subtitle>{t.projectsSubtitle}</Subtitle>
    </ProjectsSection>
  )
}

export default ProjectsGrid