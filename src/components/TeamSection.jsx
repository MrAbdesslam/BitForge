import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

const TeamSection = styled.section`
  padding: 5rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
  text-align: center;
  background-color: ${props => props.theme.primaryBg};
  transition: background-color 0.3s ease;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  color: ${props => props.theme.headingText};
  margin-bottom: 1rem;
  font-weight: 700;
  transition: color 0.3s ease;
`;

const SectionSubtitle = styled.p`
  font-size: 1.1rem;
  color: ${props => props.theme.secondaryText};
  margin-bottom: 3rem;
  transition: color 0.3s ease;
`;

const CardContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 400px;
`;

const NavButton = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  font-size: 3rem;
  background: rgba(18, 173, 230, 0.9);
  color: white;
  border: none;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 2;

  &.prev {
    left: 0;
  }

  &.next {
    right: 0;
  }

  &:hover {
    background: rgba(18, 173, 230, 1);
    transform: translateY(-50%) scale(1.1);
  }
`;

const TeamMemberCard = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
  background: ${props => props.theme.cardBg};
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 10px 30px ${props => props.theme.shadow};
  max-width: 700px;
  margin: 0 auto;
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 15px 40px ${props => props.theme.shadowMedium};
    transform: translateY(-5px);
  }

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
  }
`;

const AvatarWrapper = styled.div`
  flex-shrink: 0;
`;

const MemberImage = styled.img`
  width: 150px;
  height: 150px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid #12ADE6;
`;

const MemberInfo = styled.div`
  text-align: left;

  @media (max-width: 768px) {
    text-align: center;
  }
`;

const MemberName = styled.h3`
  font-size: 1.5rem;
  color: ${props => props.theme.headingText};
  margin-bottom: 0.5rem;
  font-weight: 600;
  transition: color 0.3s ease;
`;

const MemberRole = styled.p`
  font-size: 1rem;
  color: #12ADE6;
  margin-bottom: 0.75rem;
  font-weight: 500;
`;

const MemberDescription = styled.p`
  font-size: 0.95rem;
  color: ${props => props.theme.secondaryText};
  line-height: 1.6;
  transition: color 0.3s ease;
`;

const SliderDots = styled.div`
  display: flex;
  justify-content:center;
  gap: 0.75rem;
  margin-top: 1.5rem;
`;

const Dot = styled.button`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${props => props.active ? '#12ADE6' : '#D6D6D6'};
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: ${props => props.active ? '#12ADE6' : '#A0A0A0'};
    transform: scale(1.2);
  }
`;

function Team() {
  const members = [
    {
      id: 1,
      name: 'Alex Thompson',
      role: 'Full stack developer',
      description: 'Specialized in React, PHP, MySQL and modern CSS frameworks',
      img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      role: 'Graphic Designer',
      description: 'graphic designer who values precision and simplicity in visual communication',
      img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah'
    },
    {
      id: 3,
      name: 'Michael Chen',
      role: 'UI/UX Designer',
      description: 'I am a passionate UX/UI designer with a strong background in IT, dedicated to creating user-centered digital experiences',
      img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael'
    },
    {
      id: 4,
      name: 'Emily Rodriguez',
      role: ' Frontend Developer',
      description: 'I am a MERN stack developer specialized in frontend technologies.',
      img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily'
    },
    {
      id: 5,
      name: 'David Wilson',
      role: 'Backend Web Developer',
      description: 'I am David Wilson, fullstack web developer and an open source contributor, with 2 years of professional experience in web development.',
      img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David'
    },
    {
      id: 6,
      name: 'Jessica Lee',
      role: 'GRAPHIC DESIGNER',
      description: 'I am a graphic designer with extensive experience in creative design',
      img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jessica'
    },
    {
      id: 7,
      name: 'Robert Brown',
      role: 'IT Network Specialist',
      description: 'I am a Specialized Technician with a diploma in Computer Networking techniques and 6 years experience.',
      img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Robert'
    },
    {
      id: 8,
      name: 'Sophia Martinez',
      role: 'Full-stack developer',
      description: 'Iam a person love to building a responsive websites,and i use react for a frontend and laravel for  a backend',
      img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sophia'
    },
    {
      id: 9,
      name: 'Daniel Taylor',
      role: 'Back-end developer',
      description: 'Passionate and adaptable web developer with experience in Laravel, Inertia.js, Vue.js, and Tailwind CSS.',
      img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Daniel'
    }
     
  ];

  const [index, setIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const { t, language } = useLanguage();
  const { theme } = useTheme();
  const dir = language === 'ar' ? 'rtl' : 'ltr';

  // Auto-play functionality
  useEffect(() => {
    if (!isHovered) {
      const interval = setInterval(() => {
        setIndex(i => (i + 1) % members.length);
      }, 3000); // Change card every 3 seconds

      return () => clearInterval(interval);
    }
  }, [isHovered, members.length]);

  function prev() {
    setIndex(i => (i - 1 + members.length) % members.length);
  }

  function next() {
    setIndex(i => (i + 1) % members.length);
  }

  return (
    <TeamSection dir={dir} theme={theme}>
      <SectionTitle theme={theme}>{t.teamTitle}</SectionTitle>
      <SectionSubtitle theme={theme}>{t.teamSubtitle}</SectionSubtitle>

      <CardContainer
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <NavButton className="prev" aria-label="previous" onClick={prev}>‹</NavButton>

        <TeamMemberCard theme={theme}>
          <AvatarWrapper>
            <MemberImage src={members[index].img} alt={members[index].name} />
          </AvatarWrapper>

          <MemberInfo>
            <MemberName theme={theme}>{t[`team_${members[index].id}_name`] || members[index].name}</MemberName>
            <MemberRole>{t[`team_${members[index].id}_role`] || members[index].role}</MemberRole>
            <MemberDescription theme={theme}>{t[`team_${members[index].id}_desc`] || members[index].description}</MemberDescription>
          </MemberInfo>
        </TeamMemberCard>

        <NavButton className="next" aria-label="next" onClick={next}>›</NavButton>
      </CardContainer>

      <SliderDots>
        {members.map((m, i) => (
          <Dot key={m.id} active={i === index} onClick={() => setIndex(i)} aria-label={`Go to slide ${i+1}`} />
        ))}
      </SliderDots>
    </TeamSection>
  );
}

export default Team;