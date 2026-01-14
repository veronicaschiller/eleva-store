import styled from 'styled-components';
import { theme } from '../../theme/theme';
import { products } from '../../data/mockData';
import ProductCard from '../ProductCard/ProductCard';

const Section = styled.section`
  padding: ${theme.spacing['3xl']} ${theme.spacing.lg};
  max-width: 1400px;
  margin: 0 auto;

  @media (max-width: ${theme.breakpoints.tablet}) {
    padding: ${theme.spacing.xl} ${theme.spacing.md};
  }
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: ${theme.spacing['2xl']};
`;

const SectionTitle = styled.h2`
  font-size: ${theme.fonts.sizes['4xl']};
  font-weight: ${theme.fonts.weights.bold};
  color: ${theme.colors.primary};
  margin: 0 0 ${theme.spacing.md} 0;

  @media (max-width: ${theme.breakpoints.tablet}) {
    font-size: ${theme.fonts.sizes['2xl']};
  }
`;

const SectionSubtitle = styled.p`
  font-size: ${theme.fonts.sizes.lg};
  color: ${theme.colors.mediumGray};
  margin: 0;

  @media (max-width: ${theme.breakpoints.tablet}) {
    font-size: ${theme.fonts.sizes.base};
  }
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: ${theme.spacing.xl};

  @media (max-width: ${theme.breakpoints.wide}) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: ${theme.breakpoints.desktop}) {
    grid-template-columns: repeat(2, 1fr);
    gap: ${theme.spacing.lg};
  }

  @media (max-width: ${theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

const ViewAllButton = styled.button`
  display: block;
  margin: ${theme.spacing['2xl']} auto 0;
  padding: ${theme.spacing.md} ${theme.spacing.xl};
  font-size: ${theme.fonts.sizes.base};
  font-weight: ${theme.fonts.weights.semibold};
  background-color: transparent;
  color: ${theme.colors.primary};
  border: 2px solid ${theme.colors.primary};
  border-radius: ${theme.borderRadius.md};
  cursor: pointer;
  transition: all ${theme.transitions.normal};
  font-family: ${theme.fonts.primary};

  &:hover {
    background-color: ${theme.colors.primary};
    color: ${theme.colors.white};
    transform: translateY(-2px);
    box-shadow: ${theme.shadows.md};
  }
`;

const FeaturedProducts = () => {
  return (
    <Section>
      <SectionHeader>
        <SectionTitle>Featured Products</SectionTitle>
        <SectionSubtitle>
          Handpicked pieces for the discerning wardrobe
        </SectionSubtitle>
      </SectionHeader>
      <ProductsGrid>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ProductsGrid>
      <ViewAllButton>View All Products</ViewAllButton>
    </Section>
  );
};

export default FeaturedProducts;
