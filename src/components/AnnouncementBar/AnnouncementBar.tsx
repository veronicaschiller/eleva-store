import styled from 'styled-components';
import { theme } from '../../theme/theme';

const Bar = styled.div`
  background-color: ${theme.colors.announcement};
  color: ${theme.colors.white};
  text-align: center;
  padding: ${theme.spacing.xs} ${theme.spacing.sm};
  font-size: ${theme.fonts.sizes.sm};
  font-weight: ${theme.fonts.weights.medium};
  letter-spacing: 0.5px;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
`;

const AnnouncementBar = () => {
  return (
    <Bar>
      FREE SHIPPING ON ORDERS OVER $100 • USE CODE: WELCOME15
    </Bar>
  );
};

export default AnnouncementBar;
