import { useState } from 'react';
import styled from 'styled-components';
import { theme } from '../../theme/theme';

const Section = styled.section`
  padding: ${theme.spacing['3xl']} ${theme.spacing.lg};
  max-width: 1400px;
  margin: 0 auto;

  @media (max-width: ${theme.breakpoints.tablet}) {
    padding: ${theme.spacing.xl} ${theme.spacing.md};
  }
`;

const Container = styled.div`
  background-color: ${theme.colors.primary};
  border-radius: ${theme.borderRadius.xl};
  padding: ${theme.spacing['3xl']};
  text-align: center;
  color: ${theme.colors.white};

  @media (max-width: ${theme.breakpoints.tablet}) {
    padding: ${theme.spacing.xl} ${theme.spacing.lg};
  }
`;

const Title = styled.h2`
  font-size: ${theme.fonts.sizes['4xl']};
  font-weight: ${theme.fonts.weights.bold};
  margin: 0 0 ${theme.spacing.md} 0;

  @media (max-width: ${theme.breakpoints.tablet}) {
    font-size: ${theme.fonts.sizes['2xl']};
  }
`;

const Subtitle = styled.p`
  font-size: ${theme.fonts.sizes.lg};
  margin: 0 0 ${theme.spacing.xl} 0;
  opacity: 0.9;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;

  @media (max-width: ${theme.breakpoints.tablet}) {
    font-size: ${theme.fonts.sizes.base};
  }
`;

const Form = styled.form`
  display: flex;
  gap: ${theme.spacing.md};
  max-width: 500px;
  margin: 0 auto;

  @media (max-width: ${theme.breakpoints.mobile}) {
    flex-direction: column;
  }
`;

const Input = styled.input`
  flex: 1;
  padding: ${theme.spacing.md};
  border: none;
  border-radius: ${theme.borderRadius.md};
  font-size: ${theme.fonts.sizes.base};
  font-family: ${theme.fonts.primary};
  background-color: ${theme.colors.white};
  color: ${theme.colors.primary};

  &::placeholder {
    color: ${theme.colors.mediumGray};
  }

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px ${theme.colors.accent};
  }
`;

const SubmitButton = styled.button`
  padding: ${theme.spacing.md} ${theme.spacing.xl};
  background-color: ${theme.colors.accent};
  color: ${theme.colors.white};
  border: none;
  border-radius: ${theme.borderRadius.md};
  font-size: ${theme.fonts.sizes.base};
  font-weight: ${theme.fonts.weights.semibold};
  cursor: pointer;
  transition: all ${theme.transitions.normal};
  font-family: ${theme.fonts.primary};
  white-space: nowrap;

  &:hover {
    background-color: ${theme.colors.accentDark};
    transform: translateY(-2px);
    box-shadow: ${theme.shadows.md};
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: ${theme.breakpoints.mobile}) {
    width: 100%;
  }
`;

const SuccessMessage = styled.p`
  margin-top: ${theme.spacing.md};
  color: ${theme.colors.accent};
  font-weight: ${theme.fonts.weights.medium};
`;

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <Section>
      <Container>
        <Title>Join the ÉLEVA Community</Title>
        <Subtitle>
          Subscribe to receive exclusive offers, style tips, and be the first
          to know about new arrivals.
        </Subtitle>
        <Form onSubmit={handleSubmit}>
          <Input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <SubmitButton type="submit">Subscribe</SubmitButton>
        </Form>
        {submitted && (
          <SuccessMessage>
            Thank you for subscribing! Check your inbox for confirmation.
          </SuccessMessage>
        )}
      </Container>
    </Section>
  );
};

export default Newsletter;
