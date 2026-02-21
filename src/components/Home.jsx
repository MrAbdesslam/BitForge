import { useState, useEffect } from 'react'
import styled, { createGlobalStyle, keyframes } from 'styled-components'
import { useLanguage } from '../context/LanguageContext'
import { useTheme } from '../context/ThemeContext'

// Import Space Grotesk font
const GlobalStyle = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@700&display=swap');
`;

// Ripple animation
const ripple = keyframes`
  0% {
    transform: scale(0);
    opacity: 1;
  }
  100% {
    transform: scale(4);
    opacity: 0;
  }
`;

// Wave animation
const wave = keyframes`
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
`;

const HomeSection = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  width: 100%;
  padding: 2rem;
  text-align: center;
  position: relative;
  overflow: hidden;
  background: ${props => props.theme.primaryBg};
  direction: ${props => props.dir};
  cursor: none;
  transition: background-color 0.3s ease;
  
  @media (max-width: 768px) {
    padding: 1rem;
    cursor: auto;
    min-height: auto;
    padding-top: 4rem;
    padding-bottom: 4rem;
  }
`

const ContentWrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0 1rem;
  position: relative;
  z-index: 2;
`

const WelcomeText = styled.p`
  color: ${props => props.theme.secondaryText};
  margin-bottom: 1rem;
  font-size: 1.1rem;
  background: ${props => props.theme.gradientOverlay};
  padding: 8px 16px;
  border-radius: 20px;
  transform: translateY(-60px);
  backdrop-filter: blur(4px);
  box-shadow: 0 2px 8px ${props => props.theme.shadow};
  animation: ${wave} 3s ease-in-out infinite;
  animation-delay: 0s;
  transition: all 0.3s ease;
  
  @media (max-width: 768px) {
    font-size: 0.9rem;
    padding: 6px 12px;
    transform: translateY(0);
    margin-bottom: 1.5rem;
  }
`

const Title = styled.h1`
  width: 396px;
  height: 96px;
  margin: 0 auto 0;
  opacity: 1;
  font-family: 'Space Grotesk', sans-serif;
  font-weight: 700;
  font-style: normal;
  font-size: 96px;
  line-height: 96px;
  transform: translateY(-50px);
  letter-spacing: 0;
  text-align: center;
  vertical-align: middle;
  background: linear-gradient(89.59deg, #0E43A3 22.5%, #12ADE6 71.21%, #11D8DF 99.65%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  position: relative;
  animation: ${wave} 3s ease-in-out infinite;
  animation-delay: 0.2s;
  
  @media (max-width: 768px) {
    width: auto;
    height: auto;
    font-size: 48px;
    line-height: 48px;
    transform: translateY(0);
    margin-bottom: 1rem;
  }
  
  @media (min-width: 769px) and (max-width: 1024px) {
    font-size: 72px;
    line-height: 72px;
  }
`

const Description = styled.p`
  max-width: 800px;
  color: ${props => props.theme.secondaryText};
  font-size: 1.2rem;
  line-height: 1.6;
  margin-bottom: 2.5rem;
  animation: ${wave} 3s ease-in-out infinite;
  animation-delay: 0.4s;
  transition: color 0.3s ease;
  
  @media (max-width: 768px) {
    font-size: 1rem;
    margin-bottom: 2rem;
    padding: 0 1rem;
  }
`

const ButtonContainer = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 1rem;
  justify-content: center;
  animation: ${wave} 3s ease-in-out infinite;
  animation-delay: 0.6s;
  
  @media (max-width: 768px) {
    flex-direction: column;
    width: 100%;
    max-width: 300px;
    gap: 0.75rem;
  }
`

const Button = styled.button`
  padding: 0.8rem 2rem;
  border-radius: 50px;
  font-size: 1rem;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-2px) scale(1.05);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.47);
  }
  
  @media (max-width: 768px) {
    width: 100%;
    padding: 0.9rem 1.5rem;
  }
`

const GetStartedButton = styled(Button)`
  background: linear-gradient(to right, #0B57D0, #2AC9EF);
  color: white;
  border: none;
`

const LearnMoreButton = styled(Button)`
  background: transparent;
  color: ${props => props.theme.accentSecondary};
  border: 2px solid ${props => props.theme.accentSecondary};
  transition: all 0.3s ease;
  
  &:hover {
    background: ${props => props.theme.accentSecondary};
    color: white;
  }
`

const BackgroundBlur = styled.div`
  position: absolute;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  filter: blur(100px);
  z-index: -1;
  opacity: 0.3;

  &.top-right {
    top: -100px;
    right: -100px;
    background: #2AC9EF;
  }

  &.bottom-left {
    bottom: -100px;
    left: -100px;
    background: #0B57D0;
  }
`

const DecorativeCircle = styled.div`
  position: absolute;
  width: 128px;
  height: 128px;
  top: 388px;
  right: calc(100% - 229px);
  border-radius: 9999px;
  background: #D9FEFF;
  filter: blur(24px);
  opacity: 1;
  z-index: 0;
  animation: ${wave} 4s ease-in-out infinite;
  animation-delay: 0s;
  transition: transform 0.3s ease-out;
  transform: translate(${props => props.$offsetX || 0}px, ${props => props.$offsetY || 0}px);
`

const SmallDecorativeCircle = styled.div`
  position: absolute;
  width: 64px;
  height: 64px;
  top: 322px;
  right: calc(100% - 141px);
  border-radius: 9999px;
  background: #7F66FF4C;
  filter: blur(16px);
  opacity: 1;
  z-index: 0;
  animation: ${wave} 4s ease-in-out infinite;
  animation-delay: 0.5s;
  transition: transform 0.3s ease-out;
  transform: translate(${props => props.$offsetX || 0}px, ${props => props.$offsetY || 0}px);
`

const TopLeftCircle = styled.div`
  position: absolute;
  width: 80px;
  height: 80px;
  top: 80px;
  right: 40px;
  border-radius: 9999px;
  background: #4827EC33;
  filter: blur(24px);
  opacity: 1;
  z-index: 0;
  animation: ${wave} 4s ease-in-out infinite;
  animation-delay: 1s;
  transition: transform 0.3s ease-out;
  transform: translate(${props => props.$offsetX || 0}px, ${props => props.$offsetY || 0}px);
`

const RippleContainer = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;
`

const Ripple = styled.div`
  position: absolute;
  border: 2px solid ${props => props.$color || '#12ADE6'};
  border-radius: 50%;
  animation: ${ripple} 1s ease-out;
  pointer-events: none;
  left: ${props => props.$x}px;
  top: ${props => props.$y}px;
  width: 50px;
  height: 50px;
  margin-left: -25px;
  margin-top: -25px;
`

const CustomCursor = styled.div`
  position: fixed;
  width: 20px;
  height: 20px;
  border: 2px solid #12ADE6;
  border-radius: 50%;
  pointer-events: none;
  z-index: 9999;
  transition: all 0.1s ease;
  transform: translate(-50%, -50%);
  left: ${props => props.$x}px;
  top: ${props => props.$y}px;
  
  &::after {
    content: '';
    position: absolute;
    width: 4px;
    height: 4px;
    background: #12ADE6;
    border-radius: 50%;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
  
  @media (max-width: 768px) {
    display: none;
  }
`

function Home() {
  const { language, t } = useLanguage()
  const { theme } = useTheme()
  const dir = language === 'ar' ? 'rtl' : 'ltr'
  
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [ripples, setRipples] = useState([])
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e
    const { innerWidth, innerHeight } = window
    
    // Update cursor position
    setCursorPos({ x: clientX, y: clientY })
    
    // Calculate normalized position (-1 to 1) for parallax
    const x = (clientX / innerWidth - 0.5) * 2
    const y = (clientY / innerHeight - 0.5) * 2
    
    setMousePosition({ x, y })
    
    // Create ripple effect on mouse move (throttled)
    const now = Date.now()
    if (!handleMouseMove.lastRipple || now - handleMouseMove.lastRipple > 150) {
      handleMouseMove.lastRipple = now
      
      const colors = ['#12ADE6', '#2AC9EF', '#0B57D0', '#11D8DF']
      const randomColor = colors[Math.floor(Math.random() * colors.length)]
      
      const newRipple = {
        id: now,
        x: clientX,
        y: clientY,
        color: randomColor
      }
      
      setRipples(prev => [...prev, newRipple])
      
      // Remove ripple after animation
      setTimeout(() => {
        setRipples(prev => prev.filter(r => r.id !== newRipple.id))
      }, 1000)
    }
  }

  return (
    <>
      <GlobalStyle />
      <HomeSection dir={dir} theme={theme} onMouseMove={handleMouseMove}>
        <CustomCursor $x={cursorPos.x} $y={cursorPos.y} />
        <BackgroundBlur className="top-right" />
        <BackgroundBlur className="bottom-left" />
        <DecorativeCircle 
          $offsetX={mousePosition.x * 40}
          $offsetY={mousePosition.y * 40}
        />
        <SmallDecorativeCircle 
          $offsetX={mousePosition.x * 30}
          $offsetY={mousePosition.y * 30}
        />
        <TopLeftCircle 
          $offsetX={mousePosition.x * 20}
          $offsetY={mousePosition.y * 20}
        />
        
        <RippleContainer>
          {ripples.map(ripple => (
            <Ripple 
              key={ripple.id}
              $x={ripple.x}
              $y={ripple.y}
              $color={ripple.color}
            />
          ))}
        </RippleContainer>
        
        <ContentWrapper>
          <WelcomeText theme={theme}>{t.welcome}</WelcomeText>
          <Title>{t.title}</Title>
          <Description theme={theme}>
            {t.description}
          </Description>
          <ButtonContainer>
            <GetStartedButton>{t.getStarted}</GetStartedButton>
            <LearnMoreButton theme={theme}>{t.learnMore}</LearnMoreButton>
          </ButtonContainer>
        </ContentWrapper>
      </HomeSection>
    </>
  );
}

export default Home;
