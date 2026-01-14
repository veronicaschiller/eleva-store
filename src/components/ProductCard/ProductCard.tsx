import styled from 'styled-components';
import { theme } from '../../theme/theme';
import type { Product } from '../../types/types';
import { useCart } from '../../context/CartContext';

const Card = styled.div`
  position: relative;
  border-radius: ${theme.borderRadius.lg};
  overflow: hidden;
  background-color: ${theme.colors.white};
  transition: all ${theme.transitions.normal};

  &:hover {
    transform: translateY(-8px);
    box-shadow: ${theme.shadows.hover};

    img {
      transform: scale(1.05);
    }

    .add-to-cart {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  padding-top: 133%;
  overflow: hidden;
  background-color: ${theme.colors.beige};
  cursor: pointer;
`;

const ProductImage = styled.img`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform ${theme.transitions.slow};
`;

const BadgeContainer = styled.div`
  position: absolute;
  top: ${theme.spacing.sm};
  left: ${theme.spacing.sm};
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
  z-index: 1;
`;

const Badge = styled.span<{ $type?: string }>`
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  border-radius: ${theme.borderRadius.sm};
  font-size: ${theme.fonts.sizes.xs};
  font-weight: ${theme.fonts.weights.semibold};
  text-transform: uppercase;
  letter-spacing: 0.5px;
  background-color: ${({ $type }) => {
    switch ($type) {
      case 'NEW':
        return theme.colors.primary;
      case 'Best Seller':
        return theme.colors.accent;
      case 'Limited':
        return theme.colors.accentDark;
      default:
        return theme.colors.primary;
    }
  }};
  color: ${theme.colors.white};
`;

const DiscountBadge = styled(Badge)`
  position: absolute;
  top: ${theme.spacing.sm};
  right: ${theme.spacing.sm};
  background-color: ${theme.colors.error};
`;

const ProductInfo = styled.div`
  padding: ${theme.spacing.md};
`;

const ProductName = styled.h3`
  font-size: ${theme.fonts.sizes.base};
  font-weight: ${theme.fonts.weights.medium};
  color: ${theme.colors.primary};
  margin: 0 0 ${theme.spacing.xs} 0;
  line-height: 1.4;
`;

const PriceContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
`;

const Price = styled.span`
  font-size: ${theme.fonts.sizes.lg};
  font-weight: ${theme.fonts.weights.bold};
  color: ${theme.colors.primary};
`;

const OldPrice = styled.span`
  font-size: ${theme.fonts.sizes.base};
  color: ${theme.colors.mediumGray};
  text-decoration: line-through;
`;

const AddToCartButton = styled.button`
  position: absolute;
  bottom: ${theme.spacing.md};
  left: ${theme.spacing.md};
  right: ${theme.spacing.md};
  padding: ${theme.spacing.sm} ${theme.spacing.md};
  background-color: ${theme.colors.primary};
  color: ${theme.colors.white};
  border: none;
  border-radius: ${theme.borderRadius.md};
  font-size: ${theme.fonts.sizes.sm};
  font-weight: ${theme.fonts.weights.semibold};
  cursor: pointer;
  transition: all ${theme.transitions.normal};
  font-family: ${theme.fonts.primary};
  opacity: 0;
  transform: translateY(10px);

  &:hover {
    background-color: ${theme.colors.accent};
  }

  &:active {
    transform: translateY(0) scale(0.98);
  }
`;

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addItem, openCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(product);
    openCart();
  };

  return (
    <Card>
      <ImageContainer>
        <ProductImage src={product.image} alt={product.name} />
        {product.badges && product.badges.length > 0 && (
          <BadgeContainer>
            {product.badges.map((badge) => (
              <Badge key={badge} $type={badge}>
                {badge}
              </Badge>
            ))}
          </BadgeContainer>
        )}
        {product.discount && (
          <DiscountBadge>-{product.discount}%</DiscountBadge>
        )}
        <AddToCartButton className="add-to-cart" onClick={handleAddToCart}>
          Add to Cart
        </AddToCartButton>
      </ImageContainer>
      <ProductInfo>
        <ProductName>{product.name}</ProductName>
        <PriceContainer>
          <Price>${product.price.toFixed(2)}</Price>
          {product.oldPrice && (
            <OldPrice>${product.oldPrice.toFixed(2)}</OldPrice>
          )}
        </PriceContainer>
      </ProductInfo>
    </Card>
  );
};

export default ProductCard;
