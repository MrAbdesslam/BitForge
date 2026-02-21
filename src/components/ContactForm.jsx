import styled from 'styled-components'
import { useState } from 'react'
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi'
import { useLanguage } from '../context/LanguageContext'
import { useTheme } from '../context/ThemeContext'

const ContactSection = styled.section`
  width: 100%;
  min-height: 100vh;
  background: ${props => props.theme.secondaryBg};
  padding: 4rem 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
 direction: ltr;
  text-align: left;
  transition: background-color 0.3s ease;
`

const HeaderContainer = styled.div`
  text-align: center;
  margin-bottom: 4rem;
  width: 100%;
`

const Title = styled.h2`
  font-size: 2.5rem;
  color: #12ADE6;
  margin-bottom: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.5px;
`

const Subtitle = styled.p`
  font-size: 1rem;
  color: #6b7280;
  font-weight: 400;
  direction: ltr;
`

const ContentWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  max-width: 1200px;
  width: 100%;
  align-items: start;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`

const LeftSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`

const ContactInfoBox = styled.div`
  background: ${props => props.theme.cardBg};
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 10px 30px ${props => props.theme.shadow};
  transition: all 0.3s ease;
`

const ContactInfoTitle = styled.h3`
  font-size: 1.25rem;
  color: ${props => props.theme.headingText};
  margin-bottom: 1.5rem;
  font-weight: 700;
  transition: color 0.3s ease;
`

const ContactItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1.5rem;
  text-align: left;
  flex-direction: row;

  &:last-child {
    margin-bottom: 0;
  }
`

const IconBox = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #6C63FF;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.2rem;
  flex-shrink: 0;
`

const ContactText = styled.div`
  h4 {
    font-size: 1rem;
    color: ${props => props.theme.headingText};
    margin: 0 0 0.25rem 0;
    font-weight: 600;
    text-align: left;
    transition: color 0.3s ease;
  }

  p {
    font-size: 0.9rem;
    color: ${props => props.theme.secondaryText};
    margin: 0;
    text-align: left;
    transition: color 0.3s ease;
  }
`

const WhyChooseBox = styled.div`
  background: ${props => props.theme.cardBg};
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 10px 30px ${props => props.theme.shadow};
  transition: all 0.3s ease;
`

const WhyChooseTitle = styled.h3`
  font-size: 1.25rem;
  color: ${props => props.theme.headingText};
  margin-bottom: 1.5rem;
  font-weight: 700;
  transition: color 0.3s ease;
`

const WhyChooseList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;

  li {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    color: #6b7280;
    font-size: 0.95rem;
    margin-bottom: 1rem;
    font-weight: 500;
    text-align: left;
    flex-direction: row;

    &:before {
      content: '●';
      color: #6C63FF;
      font-size: 1.2rem;
    }

    &:last-child {
      margin-bottom: 0;
    }
  }
`

const RightSection = styled.div`
  background: ${props => props.theme.cardBg};
  border-radius: 12px;
  padding: 2.5rem;
  box-shadow: 0 10px 30px ${props => props.theme.shadow};
  direction: ltr;
  text-align: left;
  transition: all 0.3s ease;
`

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
`

const Label = styled.label`
  font-size: 0.95rem;
  color: ${props => props.theme.headingText};
  margin-bottom: 0.5rem;
  font-weight: 600;
  display: block;
  text-align: left;
  transition: color 0.3s ease;
`

const Input = styled.input`
  padding: 0.75rem 1rem;
  border: 1px solid ${props => props.theme.border};
  border-radius: 8px;
  font-size: 0.95rem;
  font-family: inherit;
  transition: all 0.3s ease;
  text-align: left;
  direction: ltr;
  background: ${props => props.theme.cardBg};
  color: ${props => props.theme.primaryText};

  &:focus {
    outline: none;
    border-color: #12ADE6;
    box-shadow: 0 0 0 3px rgba(18, 173, 230, 0.1);
  }

  &::placeholder {
    color: #9CA3AF;
  }
`

const TextArea = styled.textarea`
  padding: 0.75rem 1rem;
  border: 1px solid ${props => props.theme.border};
  border-radius: 8px;
  font-size: 0.95rem;
  min-height: 120px;
  resize: vertical;
  font-family: inherit;
  transition: all 0.3s ease;
  text-align: left;
  direction: ltr;
  background: ${props => props.theme.cardBg};
  color: ${props => props.theme.primaryText};

  &:focus {
    outline: none;
    border-color: #12ADE6;
    box-shadow: 0 0 0 3px rgba(18, 173, 230, 0.1);
  }

  &::placeholder {
    color: #9CA3AF;
  }
`

const SubmitButton = styled.button`
  background: linear-gradient(135deg, #3437F1 0%, #12ADE6 100%);
  color: white;
  border: none;
  padding: 0.9rem 2rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  flex-direction: row;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(18, 173, 230, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
`

function ContactForm() {
  const { t } = useLanguage()
  const { theme } = useTheme()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('تم إرسال رسالتك بنجاح!')
    setFormData({ name: '', email: '', message: '' })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <ContactSection theme={theme}>
      <HeaderContainer>
        <Title>{t.contactTitle}</Title>
        <Subtitle>{t.contactSubtitle}</Subtitle>
      </HeaderContainer>

      <ContentWrapper>
        <LeftSection>
          <ContactInfoBox theme={theme}>
            <ContactInfoTitle theme={theme}>{t.contactTitle}</ContactInfoTitle>
            <ContactItem>
              <IconBox><FiMail size={20} /></IconBox>
              <ContactText theme={theme}>
                <h4>{t.email}</h4>
                <p>{t.contactEmail}</p>
              </ContactText>
            </ContactItem>
            <ContactItem>
              <IconBox><FiPhone size={20} /></IconBox>
              <ContactText theme={theme}>
                <h4>{t.phone}</h4>
                <p>{t.contactPhone}</p>
              </ContactText>
            </ContactItem>
            <ContactItem>
              <IconBox><FiMapPin size={20} /></IconBox>
              <ContactText theme={theme}>
                <h4>{t.location}</h4>
                <p>{t.contactLocation}</p>
              </ContactText>
            </ContactItem>
          </ContactInfoBox>

          <WhyChooseBox theme={theme}>
            <WhyChooseTitle theme={theme}>{t.whyChoose}</WhyChooseTitle>
            <WhyChooseList>
              <li>{t.expert}</li>
              <li>{t.cutting}</li>
              <li>{t.support}</li>
              <li>{t.agile}</li>
            </WhyChooseList>
          </WhyChooseBox>
        </LeftSection>

        <RightSection theme={theme}>
          <Form onSubmit={handleSubmit}>
            <FormGroup>
              <Label htmlFor="name" theme={theme}>{t.name}</Label>
              <Input
                theme={theme}
                id="name"
                type="text"
                name="name"
                placeholder={t.enterName}
                value={formData.name}
                onChange={handleChange}
                required
              />
            </FormGroup>
            <FormGroup>
              <Label htmlFor="email" theme={theme}>{t.email}</Label>
              <Input
                theme={theme}
                id="email"
                type="email"
                name="email"
                placeholder={t.enterEmail}
                value={formData.email}
                onChange={handleChange}
                required
              />
            </FormGroup>
            <FormGroup>
              <Label htmlFor="message" theme={theme}>{t.message}</Label>
              <TextArea
                theme={theme}
                id="message"
                name="message"
                placeholder={t.tellProject}
                value={formData.message}
                onChange={handleChange}
                required
              />
            </FormGroup>
            <SubmitButton type="submit">
              <FiSend size={18} /> {t.sendMessage}
            </SubmitButton>
          </Form>
        </RightSection>
      </ContentWrapper>
    </ContactSection>
  )
}

export default ContactForm
