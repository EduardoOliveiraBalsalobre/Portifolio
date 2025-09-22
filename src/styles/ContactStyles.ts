import styled from "styled-components";

export const Container = styled.div`
  padding: 2rem;
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
`;

export const SocialSection = styled.div`
  display: flex;
  justify-content: center;
  gap: 2.5rem;
  margin: 2rem 0;
`;

export const SocialIcon = styled.a`
  font-size: 3.5rem;
  color: #000000c8;
  transition: color 0.2s, transform 0.2s;

  &:hover {
    color: #000000ff;
    transform: scale(1.15);
  }
`;

export const Footer = styled.footer`
  margin-top: 3rem;
  padding: 1.2rem 0 0.5rem 0;
  border-top: 1px solid #e5e7eb;
`;

export const FooterText = styled.p`
  color: #374151;
  font-size: 1.1rem;
  font-weight: 500;
`;