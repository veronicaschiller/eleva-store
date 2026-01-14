import styled from 'styled-components';
import { theme } from '../../theme/theme';
import { categories } from '../../data/mockData';

const Section = styled.section`
  padding: ${theme.spacing['3xl']} ${theme.spacing.lg};
  background-color: ${theme.colors.offWhite};

  @media (max-width: ${theme.breakpoints.tablet}) {
    padding: ${theme.spacing.xl} ${theme.spacing.md};
  }
`;

const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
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

const CategoriesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${theme.spacing.xl};

  @media (max-width: ${theme.breakpoints.desktop}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: ${theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
    gap: ${theme.spacing.lg};
  }
`;

const CategoryCard = styled.div`
  position: relative;
  height: 400px;
  border-radius: ${theme.borderRadius.xl};
  overflow: hidden;
  cursor: pointer;
  transition: all ${theme.transitions.normal};

  &:hover {
    transform: translateY(-8px);
    box-shadow: ${theme.shadows.hover};

    img {
      transform: scale(1.1);
    }

    .overlay {
      background: rgba(0, 0, 0, 0.5);
    }
  }

  @media (max-width: ${theme.breakpoints.tablet}) {
    height: 300px;
  }
`;

const CategoryImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform ${theme.transitions.slow};
`;

const Overlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  padding: ${theme.spacing.xl};
  transition: background ${theme.transitions.normal};

  @media (max-width: ${theme.breakpoints.mobile}) {
    padding: ${theme.spacing.lg};
  }
`;

const CategoryName = styled.h3`
  font-size: ${theme.fonts.sizes['3xl']};
  font-weight: ${theme.fonts.weights.bold};
  color: ${theme.colors.white};
  margin: 0 0 ${theme.spacing.xs} 0;

  @media (max-width: ${theme.breakpoints.tablet}) {
    font-size: ${theme.fonts.sizes['2xl']};
  }
`;

const CategoryInfo = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: ${theme.colors.white};
`;

const ItemCount = styled.span`
  font-size: ${theme.fonts.sizes.base};
  opacity: 0.9;
`;

const ExploreLink = styled.span`
  font-size: ${theme.fonts.sizes.base};
  font-weight: ${theme.fonts.weights.semibold};
  display: flex;
  align-items: center;
  gap: ${theme.spacing.xs};

  &::after {
    content: '→';
    transition: transform ${theme.transitions.fast};
  }

  ${CategoryCard}:hover &::after {
    transform: translateX(4px);
  }
`;

const ShopByCategory = () => {
  return (
    <Section>
      <Container>
        <SectionHeader>
          <SectionTitle>Shop by Category</SectionTitle>
          <SectionSubtitle>
            Explore our curated collections
          </SectionSubtitle>
        </SectionHeader>
        <CategoriesGrid>
          {categories.map((category) => (
            <CategoryCard key={category.id}>
              <CategoryImage src={category.image} alt={category.name} />
              <Overlay className="overlay">
                <CategoryName>{category.name}</CategoryName>
                <CategoryInfo>
                  <ItemCount>{category.itemCount} items</ItemCount>
                  <ExploreLink>Explore</ExploreLink>
                </CategoryInfo>
              </Overlay>
            </CategoryCard>
          ))}
        </CategoriesGrid>
      </Container>
    </Section>
  );
};

export default ShopByCategory;
