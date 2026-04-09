import styled from 'styled-components';

const StyledLink = styled.a`
  text-decoration: none;
  color: black;
  margin-right: 1rem;

  &:hover {
    color: red;
  }

  @media (max-width: 600px) {
    display: none;
  }
`;

export default function NavLink({ href, children }) {
  return <StyledLink href={href}>{children}</StyledLink>;
}
