import styled from 'styled-components';
import { theme } from '../../theme/theme';
import { benefits } from '../../data/mockData';

const BenefitsSection = styled.section`
  padding: ${theme.spacing['2xl']} ${theme.spacing.lg};
  background-color: ${theme.colors.offWhite};

  @media (max-width: ${theme.breakpoints.tablet}) {
    padding: ${theme.spacing.xl} ${theme.spacing.md};
  }
`;

const BenefitsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: ${theme.spacing.lg};
  max-width: 1400px;
  margin: 0 auto;

  @media (max-width: ${theme.breakpoints.desktop}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: ${theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const BenefitCard = styled.div`
  background-color: ${theme.colors.white};
  padding: ${theme.spacing.xl};
  border-radius: ${theme.borderRadius.lg};
  text-align: center;
  box-shadow: ${theme.shadows.sm};
  transition: all ${theme.transitions.normal};

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${theme.shadows.md};
  }
`;

const BenefitIcon = styled.div`
  font-size: ${theme.fonts.sizes['3xl']};
  margin-bottom: ${theme.spacing.md};
`;

const BenefitTitle = styled.h3`
  font-size: ${theme.fonts.sizes.lg};
  font-weight: ${theme.fonts.weights.semibold};
  color: ${theme.colors.primary};
  margin: 0 0 ${theme.spacing.xs} 0;
`;

const BenefitDescription = styled.p`
  font-size: ${theme.fonts.sizes.sm};
  color: ${theme.colors.mediumGray};
  margin: 0;
  line-height: 1.5;
`;

const Benefits = () => {
  return (
    <BenefitsSection>
      <BenefitsGrid>
        {benefits.map((benefit) => (
          <BenefitCard key={benefit.id}>
            <BenefitIcon>{benefit.icon}</BenefitIcon>
            <BenefitTitle>{benefit.title}</BenefitTitle>
            <BenefitDescription>{benefit.description}</BenefitDescription>
          </BenefitCard>
        ))}
      </BenefitsGrid>
    </BenefitsSection>
  );
};

export default Benefits;
