import { useState, useEffect } from 'react';
import styled from 'styled-components';
import { theme } from '../../theme/theme';
import { useCart } from '../../context/CartContext';

const HeaderWrapper = styled.header<{ $isScrolled: boolean }>`
  background-color: ${theme.colors.white};
  position: fixed;
  top: 32px;
  left: 0;
  right: 0;
  z-index: 999;
  transition: all ${theme.transitions.normal};
  box-shadow: ${({ $isScrolled }) =>
    $isScrolled ? theme.shadows.md : 'none'};

  @media (max-width: ${theme.breakpoints.mobile}) {
    top: 32px;
  }
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${theme.spacing.md} ${theme.spacing.lg};
  max-width: 1400px;
  margin: 0 auto;

  @media (max-width: ${theme.breakpoints.tablet}) {
    padding: ${theme.spacing.sm} ${theme.spacing.md};
  }
`;

const Brand = styled.div`
  font-size: ${theme.fonts.sizes['2xl']};
  font-weight: ${theme.fonts.weights.bold};
  letter-spacing: 2px;
  color: ${theme.colors.primary};
  cursor: pointer;

  @media (max-width: ${theme.breakpoints.tablet}) {
    font-size: ${theme.fonts.sizes.xl};
  }
`;

const Menu = styled.ul`
  display: flex;
  gap: ${theme.spacing.lg};
  list-style: none;
  margin: 0;
  padding: 0;

  @media (max-width: ${theme.breakpoints.desktop}) {
    display: none;
  }
`;

const MenuItem = styled.li`
  font-size: ${theme.fonts.sizes.base};
  font-weight: ${theme.fonts.weights.medium};
  color: ${theme.colors.darkGray};
  cursor: pointer;
  transition: color ${theme.transitions.fast};
  white-space: nowrap;

  &:hover {
    color: ${theme.colors.accent};
  }
`;

const Icons = styled.div`
  display: flex;
  gap: ${theme.spacing.md};
  align-items: center;
`;

const IconButton = styled.button<{ $hasNotification?: boolean }>`
  background: none;
  border: none;
  font-size: ${theme.fonts.sizes.xl};
  cursor: pointer;
  padding: ${theme.spacing.xs};
  color: ${theme.colors.primary};
  transition: transform ${theme.transitions.fast};
  position: relative;

  &:hover {
    transform: scale(1.1);
  }

  ${({ $hasNotification }) =>
    $hasNotification &&
    `
    &::after {
      content: attr(data-count);
      position: absolute;
      top: 0;
      right: 0;
      background-color: ${theme.colors.accent};
      color: ${theme.colors.white};
      font-size: 10px;
      font-weight: ${theme.fonts.weights.bold};
      width: 16px;
      height: 16px;
      border-radius: ${theme.borderRadius.full};
      display: flex;
      align-items: center;
      justify-content: center;
    }
  `}

  @media (max-width: ${theme.breakpoints.mobile}) {
    font-size: ${theme.fonts.sizes.lg};
  }
`;

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { toggleCart, totalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <HeaderWrapper $isScrolled={isScrolled}>
      <Nav>
        <Brand>ÉLEVA</Brand>
        
        <Menu>
          <MenuItem>New Arrivals</MenuItem>
          <MenuItem>Collections</MenuItem>
          <MenuItem>Best Sellers</MenuItem>
          <MenuItem>Sale</MenuItem>
        </Menu>

        <Icons>
          <IconButton aria-label="Search">🔍</IconButton>
          <IconButton aria-label="Wishlist">🤍</IconButton>
          <IconButton aria-label="User">👤</IconButton>
          <IconButton 
            aria-label="Cart" 
            $hasNotification={totalItems > 0}
            data-count={totalItems}
            onClick={toggleCart}
          >
            🛍️
          </IconButton>
        </Icons>
      </Nav>
    </HeaderWrapper>
  );
};

export default Header;
