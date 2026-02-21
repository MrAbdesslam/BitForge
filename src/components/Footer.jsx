import styled from 'styled-components'
import { FiFacebook, FiLinkedin, FiTwitter, FiInstagram, FiMail } from 'react-icons/fi'
import { useLanguage } from '../context/LanguageContext'

const FooterWrapper = styled.footer`
  background: linear-gradient(135deg, #0B0443 0%, #1E0EAF 100%);
  color: white;
  padding: 3rem 2rem 1rem 2rem;
  direction: ${props => props.dir};
`

const FooterContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 4rem;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`

const FooterSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  text-align: left;
`

const SectionTitle = styled.h3`
  font-size: 1rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: white;
`

const LogoSection = styled(FooterSection)`
  gap: 1.5rem;
`

const LogoBox = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.2rem;
  font-weight: bold;
  justify-content: flex-start;
`

const LogoIcon = styled.div`
  width: 24px;
  height: 24px;
  background: white;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #0B0443;
  font-size: 1.2rem;
`

const Description = styled.p`
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.6;
  text-align: left;
`

const SocialLinks = styled.div`
  display: flex;
  gap: 1rem;
  justify-content: flex-start;
`

const SocialIcon = styled.a`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  text-decoration: none;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: translateY(-2px);
  }
`

const LinkList = styled.ul`
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  text-align: left;
`

const LinkItem = styled.li`
  font-size: 0.9rem;
`

const FooterLink = styled.a`
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  transition: color 0.3s ease;

  &:hover {
    color: white;
  }
`

const FooterBottom = styled.div`
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.7);
  direction: ltr;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
`

const CopyrightText = styled.p`
  margin: 0;
`

const PoliciesLinks = styled.div`
  display: flex;
  gap: 2rem;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 0.75rem;
  }
`

const PolicyLink = styled.a`
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  transition: color 0.3s ease;

  &:hover {
    color: white;
  }
`

function Footer() {
  const { t, language } = useLanguage()
  const dir = language === 'ar' ? 'rtl' : 'ltr'

  return (
    <FooterWrapper dir={dir}>
      <FooterContent>
        <LogoSection>
          <LogoBox>
            <img 
              src="png.png" 
              alt="BitForge Logo" 
              style={{ 
                width: '100px', 
                height: '40px', 
                objectFit: 'contain',
                display: 'block'
              }} 
            />
          </LogoBox>
          <Description>
            {t.description}
          </Description>
          <SocialLinks>
            <SocialIcon href="#" title="Facebook">
              <FiFacebook size={18} />
            </SocialIcon>
            <SocialIcon href="#" title="LinkedIn">
              <FiLinkedin size={18} />
            </SocialIcon>
            <SocialIcon href="#" title="Twitter">
              <FiTwitter size={18} />
            </SocialIcon>
            <SocialIcon href="#" title="Instagram">
              <FiInstagram size={18} />
            </SocialIcon>
            <SocialIcon href="#" title="Email">
              <FiMail size={18} />
            </SocialIcon>
          </SocialLinks>
        </LogoSection>

        <FooterSection>
          <SectionTitle>{t.services}</SectionTitle>
          <LinkList>
            <LinkItem>
              <FooterLink href="#services">{t.webDev}</FooterLink>
            </LinkItem>
            <LinkItem>
              <FooterLink href="#services">{t.mobileApps}</FooterLink>
            </LinkItem>
            <LinkItem>
              <FooterLink href="#services">{t.uiux}</FooterLink>
            </LinkItem>
            <LinkItem>
              <FooterLink href="#services">{t.graphic}</FooterLink>
            </LinkItem>
            <LinkItem>
              <FooterLink href="#services">{t.consulting}</FooterLink>
            </LinkItem>
          </LinkList>
        </FooterSection>

        <FooterSection>
          <SectionTitle>{t.company}</SectionTitle>
          <LinkList>
            <LinkItem>
              <FooterLink href="#about">{t.aboutUs}</FooterLink>
            </LinkItem>
            <LinkItem>
              <FooterLink href="#work">{t.ourWork}</FooterLink>
            </LinkItem>
            <LinkItem>
              <FooterLink href="#contact">{t.contact}</FooterLink>
            </LinkItem>
            <LinkItem>
              <FooterLink href="#careers">{t.careers}</FooterLink>
            </LinkItem>
            <LinkItem>
              <FooterLink href="#blog">{t.blog}</FooterLink>
            </LinkItem>
          </LinkList>
        </FooterSection>
      </FooterContent>

      <FooterBottom>
        <CopyrightText>{t.copyright}</CopyrightText>
        <PoliciesLinks>
          <PolicyLink href="#privacy">{t.privacy}</PolicyLink>
          <PolicyLink href="#terms">{t.terms}</PolicyLink>
          <PolicyLink href="#cookies">{t.cookies}</PolicyLink>
        </PoliciesLinks>
      </FooterBottom>
    </FooterWrapper>
  )
}

export default Footer
