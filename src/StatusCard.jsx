import styled from 'styled-components';

const StyledCard = styled.div`
  padding: 1rem;
  margin: 1rem;
  border-radius: 8px;
  color: white;
  background-color: ${(props) => {
    switch (props.$type) {
      case 'success':
        return '#4caf50'; // green
      case 'error':
        return '#f44336'; // red
      default:
        return '#2196f3'; // blue
    }
  }};
`;

export default function StatusCard({ type, children }) {
  // Use $type to avoid passing non-standard DOM attribute to the underlying div
  return <StyledCard $type={type}>{children}</StyledCard>;
}
