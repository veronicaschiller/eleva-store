import styled from 'styled-components';
import { theme } from '../../theme/theme';

const FooterWrapper = styled.footer`
  background-color: ${theme.colors.primary};
  color: ${theme.colors.white};
  padding: ${theme.spacing['3xl']} ${theme.spacing.lg} ${theme.spacing.lg};

  @media (max-width: ${theme.breakpoints.tablet}) {
    padding: ${theme.spacing.xl} ${theme.spacing.md} ${theme.spacing.md};
  }
`;

const Container = styled.div`
  max-width: 1400px;
  margin: 0 auto;
`;

const FooterTop = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: ${theme.spacing['2xl']};
  padding-bottom: ${theme.spacing.xl};
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);

  @media (max-width: ${theme.breakpoints.desktop}) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: ${theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
    gap: ${theme.spacing.xl};
  }
`;

const FooterColumn = styled.div``;

const Brand = styled.div`
  margin-bottom: ${theme.spacing.md};
`;

const BrandName = styled.h3`
  font-size: ${theme.fonts.sizes['2xl']};
  font-weight: ${theme.fonts.weights.bold};
  letter-spacing: 2px;
  margin: 0 0 ${theme.spacing.md} 0;
`;

const Description = styled.p`
  font-size: ${theme.fonts.sizes.base};
  line-height: 1.6;
  opacity: 0.8;
  margin: 0 0 ${theme.spacing.lg} 0;
`;

const SocialIcons = styled.div`
  display: flex;
  gap: ${theme.spacing.md};
`;

const SocialIcon = styled.a`
  width: 40px;
  height: 40px;
  border-radius: ${theme.borderRadius.full};
  background-color: rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${theme.fonts.sizes.lg};
  transition: all ${theme.transitions.normal};
  cursor: pointer;
  text-decoration: none;

  &:hover {
    background-color: ${theme.colors.accent};
    transform: translateY(-2px);
  }
`;

const ColumnTitle = styled.h4`
  font-size: ${theme.fonts.sizes.lg};
  font-weight: ${theme.fonts.weights.semibold};
  margin: 0 0 ${theme.spacing.md} 0;
`;

const LinkList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const LinkItem = styled.li`
  margin-bottom: ${theme.spacing.sm};
`;

const Link = styled.a`
  color: ${theme.colors.white};
  opacity: 0.8;
  text-decoration: none;
  font-size: ${theme.fonts.sizes.base};
  transition: opacity ${theme.transitions.fast};
  cursor: pointer;

  &:hover {
    opacity: 1;
    color: ${theme.colors.accent};
  }
`;

const FooterBottom = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: ${theme.spacing.lg};
  font-size: ${theme.fonts.sizes.sm};
  opacity: 0.8;

  @media (max-width: ${theme.breakpoints.tablet}) {
    flex-direction: column;
    gap: ${theme.spacing.md};
    text-align: center;
  }
`;

const Copyright = styled.p`
  margin: 0;
`;

const LegalLinks = styled.div`
  display: flex;
  gap: ${theme.spacing.lg};

  @media (max-width: ${theme.breakpoints.mobile}) {
    flex-direction: column;
    gap: ${theme.spacing.sm};
  }
`;

const Footer = () => {
  return (
    <FooterWrapper>
      <Container>
        <FooterTop>
          <FooterColumn>
            <Brand>
              <BrandName>ÉLEVA</BrandName>
              <Description>
                Premium fashion for the discerning wardrobe. Timeless pieces
                that elevate your everyday style with quality craftsmanship and
                modern elegance.
              </Description>
              <SocialIcons>
                <SocialIcon href="#" aria-label="Instagram">📷</SocialIcon>
                <SocialIcon href="#" aria-label="Facebook">📘</SocialIcon>
                <SocialIcon href="#" aria-label="Twitter">🐦</SocialIcon>
                <SocialIcon href="#" aria-label="Pinterest">📌</SocialIcon>
              </SocialIcons>
            </Brand>
          </FooterColumn>

          <FooterColumn>
            <ColumnTitle>Shop</ColumnTitle>
            <LinkList>
              <LinkItem><Link href="#">New Arrivals</Link></LinkItem>
              <LinkItem><Link href="#">Collections</Link></LinkItem>
              <LinkItem><Link href="#">Best Sellers</Link></LinkItem>
              <LinkItem><Link href="#">Sale</Link></LinkItem>
              <LinkItem><Link href="#">Gift Cards</Link></LinkItem>
            </LinkList>
          </FooterColumn>

          <FooterColumn>
            <ColumnTitle>Help</ColumnTitle>
            <LinkList>
              <LinkItem><Link href="#">Customer Service</Link></LinkItem>
              <LinkItem><Link href="#">Track Order</Link></LinkItem>
              <LinkItem><Link href="#">Returns & Exchanges</Link></LinkItem>
              <LinkItem><Link href="#">Shipping Info</Link></LinkItem>
              <LinkItem><Link href="#">Size Guide</Link></LinkItem>
            </LinkList>
          </FooterColumn>

          <FooterColumn>
            <ColumnTitle>Company</ColumnTitle>
            <LinkList>
              <LinkItem><Link href="#">About Us</Link></LinkItem>
              <LinkItem><Link href="#">Careers</Link></LinkItem>
              <LinkItem><Link href="#">Sustainability</Link></LinkItem>
              <LinkItem><Link href="#">Contact</Link></LinkItem>
              <LinkItem><Link href="#">Store Locator</Link></LinkItem>
            </LinkList>
          </FooterColumn>
        </FooterTop>

        <FooterBottom>
          <Copyright>© 2026 ÉLEVA. All rights reserved.</Copyright>
          <LegalLinks>
            <Link href="#">Privacy Policy</Link>
            <Link href="#">Terms of Service</Link>
            <Link href="#">Cookie Settings</Link>
          </LegalLinks>
        </FooterBottom>
      </Container>
    </FooterWrapper>
  );
};

export default Footer;
