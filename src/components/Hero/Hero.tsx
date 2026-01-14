import styled from 'styled-components';
import { theme } from '../../theme/theme';

const HeroSection = styled.section`
  padding: ${theme.spacing['3xl']} ${theme.spacing.lg};
  margin-top: 120px;
  max-width: 1400px;
  margin-left: auto;
  margin-right: auto;

  @media (max-width: ${theme.breakpoints.tablet}) {
    padding: ${theme.spacing.xl} ${theme.spacing.md};
    margin-top: 100px;
  }
`;

const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${theme.spacing['2xl']};
  align-items: center;

  @media (max-width: ${theme.breakpoints.desktop}) {
    grid-template-columns: 1fr;
    gap: ${theme.spacing.xl};
  }
`;

const HeroContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
`;

const Badge = styled.span`
  display: inline-block;
  background-color: ${theme.colors.beige};
  color: ${theme.colors.primary};
  padding: ${theme.spacing.xs} ${theme.spacing.md};
  border-radius: ${theme.borderRadius.full};
  font-size: ${theme.fonts.sizes.sm};
  font-weight: ${theme.fonts.weights.medium};
  letter-spacing: 0.5px;
  width: fit-content;
`;

const Headline = styled.h1`
  font-size: ${theme.fonts.sizes['5xl']};
  font-weight: ${theme.fonts.weights.bold};
  color: ${theme.colors.primary};
  line-height: 1.1;
  margin: 0;

  @media (max-width: ${theme.breakpoints.tablet}) {
    font-size: ${theme.fonts.sizes['3xl']};
  }
`;

const Subtext = styled.p`
  font-size: ${theme.fonts.sizes.lg};
  color: ${theme.colors.mediumGray};
  line-height: 1.6;
  margin: 0;

  @media (max-width: ${theme.breakpoints.tablet}) {
    font-size: ${theme.fonts.sizes.base};
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: ${theme.spacing.md};
  margin-top: ${theme.spacing.md};

  @media (max-width: ${theme.breakpoints.mobile}) {
    flex-direction: column;
  }
`;

const Button = styled.button<{ $variant?: 'primary' | 'secondary' }>`
  padding: ${theme.spacing.md} ${theme.spacing.xl};
  font-size: ${theme.fonts.sizes.base};
  font-weight: ${theme.fonts.weights.semibold};
  border-radius: ${theme.borderRadius.md};
  cursor: pointer;
  transition: all ${theme.transitions.normal};
  border: 2px solid ${theme.colors.primary};
  font-family: ${theme.fonts.primary};

  ${({ $variant }) =>
    $variant === 'primary'
      ? `
    background-color: ${theme.colors.primary};
    color: ${theme.colors.white};
    
    &:hover {
      background-color: ${theme.colors.darkGray};
      transform: translateY(-2px);
      box-shadow: ${theme.shadows.md};
    }
  `
      : `
    background-color: transparent;
    color: ${theme.colors.primary};
    
    &:hover {
      background-color: ${theme.colors.primary};
      color: ${theme.colors.white};
      transform: translateY(-2px);
    }
  `}

  @media (max-width: ${theme.breakpoints.mobile}) {
    width: 100%;
  }
`;

const HeroImageContainer = styled.div`
  position: relative;
  border-radius: ${theme.borderRadius.xl};
  overflow: hidden;
  height: 600px;

  @media (max-width: ${theme.breakpoints.desktop}) {
    height: 500px;
  }

  @media (max-width: ${theme.breakpoints.tablet}) {
    height: 400px;
  }
`;

const HeroImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const FloatingCard = styled.div`
  position: absolute;
  bottom: ${theme.spacing.lg};
  right: ${theme.spacing.lg};
  background-color: ${theme.colors.white};
  padding: ${theme.spacing.md};
  border-radius: ${theme.borderRadius.lg};
  box-shadow: ${theme.shadows.lg};
  backdrop-filter: blur(10px);

  @media (max-width: ${theme.breakpoints.mobile}) {
    bottom: ${theme.spacing.md};
    right: ${theme.spacing.md};
    padding: ${theme.spacing.sm};
  }
`;

const FloatingCardLabel = styled.div`
  font-size: ${theme.fonts.sizes.xs};
  font-weight: ${theme.fonts.weights.semibold};
  color: ${theme.colors.accent};
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: ${theme.spacing.xs};
`;

const FloatingCardPrice = styled.div`
  font-size: ${theme.fonts.sizes.xl};
  font-weight: ${theme.fonts.weights.bold};
  color: ${theme.colors.primary};
`;

const Hero = () => {
  return (
    <HeroSection>
      <HeroGrid>
        <HeroContent>
          <Badge>New Season 2026</Badge>
          <Headline>Elevate Your Everyday Style</Headline>
          <Subtext>
            Discover our curated collection of premium, timeless pieces designed
            to elevate your wardrobe. Quality craftsmanship meets modern
            elegance.
          </Subtext>
          <ButtonGroup>
            <Button $variant="primary">Shop Collection</Button>
            <Button $variant="secondary">View Lookbook</Button>
          </ButtonGroup>
        </HeroContent>

        <HeroImageContainer>
          <HeroImage
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&h=1200&fit=crop"
            alt="Fashion collection"
          />
          <FloatingCard>
            <FloatingCardLabel>Best Seller</FloatingCardLabel>
            <FloatingCardPrice>$329.00</FloatingCardPrice>
          </FloatingCard>
        </HeroImageContainer>
      </HeroGrid>
    </HeroSection>
  );
};

export default Hero;
