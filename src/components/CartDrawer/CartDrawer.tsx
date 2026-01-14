import styled from 'styled-components';
import { theme } from '../../theme/theme';
import { useCart } from '../../context/CartContext';

const Overlay = styled.div<{ $isOpen: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};
  visibility: ${({ $isOpen }) => ($isOpen ? 'visible' : 'hidden')};
  transition: all ${theme.transitions.normal};
  z-index: 9998;
`;

const Drawer = styled.div<{ $isOpen: boolean }>`
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  max-width: 450px;
  background-color: ${theme.colors.white};
  box-shadow: ${theme.shadows.lg};
  transform: translateX(${({ $isOpen }) => ($isOpen ? '0' : '100%')});
  transition: transform ${theme.transitions.normal};
  z-index: 9999;
  display: flex;
  flex-direction: column;

  @media (max-width: ${theme.breakpoints.mobile}) {
    max-width: 100%;
  }
`;

const DrawerHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${theme.spacing.lg} ${theme.spacing.xl};
  border-bottom: 1px solid ${theme.colors.lightGray};
`;

const DrawerTitle = styled.h2`
  font-size: ${theme.fonts.sizes.xl};
  font-weight: ${theme.fonts.weights.semibold};
  color: ${theme.colors.primary};
  margin: 0;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: ${theme.fonts.sizes['2xl']};
  cursor: pointer;
  padding: ${theme.spacing.xs};
  color: ${theme.colors.primary};
  transition: transform ${theme.transitions.fast};
  line-height: 1;

  &:hover {
    transform: scale(1.1);
  }
`;

const DrawerContent = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: ${theme.spacing.xl};
`;

const EmptyCart = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: ${theme.spacing.xl};
  text-align: center;
`;

const EmptyCartIcon = styled.div`
  font-size: 64px;
  margin-bottom: ${theme.spacing.lg};
  opacity: 0.3;
`;

const EmptyCartText = styled.p`
  font-size: ${theme.fonts.sizes.lg};
  color: ${theme.colors.mediumGray};
  margin: 0;
`;

const CartItems = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.lg};
`;

const CartItem = styled.div`
  display: flex;
  gap: ${theme.spacing.md};
  padding-bottom: ${theme.spacing.lg};
  border-bottom: 1px solid ${theme.colors.lightGray};

  &:last-child {
    border-bottom: none;
  }
`;

const ItemImage = styled.img`
  width: 100px;
  height: 120px;
  object-fit: cover;
  border-radius: ${theme.borderRadius.md};
  background-color: ${theme.colors.beige};
`;

const ItemInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: ${theme.spacing.xs};
`;

const ItemName = styled.h3`
  font-size: ${theme.fonts.sizes.base};
  font-weight: ${theme.fonts.weights.medium};
  color: ${theme.colors.primary};
  margin: 0;
`;

const ItemPrice = styled.div`
  font-size: ${theme.fonts.sizes.lg};
  font-weight: ${theme.fonts.weights.semibold};
  color: ${theme.colors.primary};
`;

const QuantityControls = styled.div`
  display: flex;
  align-items: center;
  gap: ${theme.spacing.sm};
  margin-top: auto;
`;

const QuantityButton = styled.button`
  width: 32px;
  height: 32px;
  border: 1px solid ${theme.colors.lightGray};
  background-color: ${theme.colors.white};
  border-radius: ${theme.borderRadius.sm};
  cursor: pointer;
  font-size: ${theme.fonts.sizes.base};
  font-weight: ${theme.fonts.weights.semibold};
  color: ${theme.colors.primary};
  transition: all ${theme.transitions.fast};
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background-color: ${theme.colors.primary};
    color: ${theme.colors.white};
    border-color: ${theme.colors.primary};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const Quantity = styled.span`
  font-size: ${theme.fonts.sizes.base};
  font-weight: ${theme.fonts.weights.medium};
  min-width: 30px;
  text-align: center;
`;

const RemoveButton = styled.button`
  background: none;
  border: none;
  color: ${theme.colors.error};
  font-size: ${theme.fonts.sizes.sm};
  cursor: pointer;
  padding: ${theme.spacing.xs};
  transition: opacity ${theme.transitions.fast};

  &:hover {
    opacity: 0.7;
  }
`;

const DrawerFooter = styled.div`
  padding: ${theme.spacing.xl};
  border-top: 1px solid ${theme.colors.lightGray};
`;

const TotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${theme.spacing.lg};
`;

const TotalLabel = styled.span`
  font-size: ${theme.fonts.sizes.lg};
  font-weight: ${theme.fonts.weights.semibold};
  color: ${theme.colors.primary};
`;

const TotalPrice = styled.span`
  font-size: ${theme.fonts.sizes['2xl']};
  font-weight: ${theme.fonts.weights.bold};
  color: ${theme.colors.primary};
`;

const CheckoutButton = styled.button`
  width: 100%;
  padding: ${theme.spacing.md};
  background-color: ${theme.colors.primary};
  color: ${theme.colors.white};
  border: none;
  border-radius: ${theme.borderRadius.md};
  font-size: ${theme.fonts.sizes.base};
  font-weight: ${theme.fonts.weights.semibold};
  cursor: pointer;
  transition: all ${theme.transitions.normal};
  font-family: ${theme.fonts.primary};

  &:hover {
    background-color: ${theme.colors.darkGray};
    transform: translateY(-2px);
    box-shadow: ${theme.shadows.md};
  }
`;

const CartDrawer = () => {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalPrice } =
    useCart();

  return (
    <>
      <Overlay $isOpen={isOpen} onClick={closeCart} />
      <Drawer $isOpen={isOpen}>
        <DrawerHeader>
          <DrawerTitle>Shopping Cart ({items.length})</DrawerTitle>
          <CloseButton onClick={closeCart} aria-label="Close cart">
            ✕
          </CloseButton>
        </DrawerHeader>

        <DrawerContent>
          {items.length === 0 ? (
            <EmptyCart>
              <EmptyCartIcon>🛍️</EmptyCartIcon>
              <EmptyCartText>Your cart is empty</EmptyCartText>
            </EmptyCart>
          ) : (
            <CartItems>
              {items.map((item) => (
                <CartItem key={item.id}>
                  <ItemImage src={item.image} alt={item.name} />
                  <ItemInfo>
                    <ItemName>{item.name}</ItemName>
                    <ItemPrice>${item.price.toFixed(2)}</ItemPrice>
                    <QuantityControls>
                      <QuantityButton
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        disabled={item.quantity <= 1}
                      >
                        −
                      </QuantityButton>
                      <Quantity>{item.quantity}</Quantity>
                      <QuantityButton
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                      >
                        +
                      </QuantityButton>
                      <RemoveButton onClick={() => removeItem(item.id)}>
                        Remove
                      </RemoveButton>
                    </QuantityControls>
                  </ItemInfo>
                </CartItem>
              ))}
            </CartItems>
          )}
        </DrawerContent>

        {items.length > 0 && (
          <DrawerFooter>
            <TotalRow>
              <TotalLabel>Total</TotalLabel>
              <TotalPrice>${totalPrice.toFixed(2)}</TotalPrice>
            </TotalRow>
            <CheckoutButton>Proceed to Checkout</CheckoutButton>
          </DrawerFooter>
        )}
      </Drawer>
    </>
  );
};

export default CartDrawer;
