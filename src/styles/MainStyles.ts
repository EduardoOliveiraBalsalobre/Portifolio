
import { Link } from "react-router-dom";
import styled from "styled-components";

export const MainContainer = styled.main`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem;
  background: #f9fafb;
  min-height: 100vh;
`;

export const NavLinks = styled.nav`
  display: flex;
  justify-content: center;
  width:100%;
  height: 3em;
  box-shadow: 0 4px 6px #000000 ;
  background: #1f1f25ff;
  gap: 2rem;
  margin-bottom: 2rem;
`;

export const ButtonLink = styled(Link)`
  display: flex;
  text-align:center;  
  text-decoration: none;
  padding: 1em 1.5em;
  cursor: pointer;
  color: #fff;
  font-weight: 600;
  font-size: 1rem;
  outline:none;
  &:hover {
    background: rgba(63, 63, 63, 0.81);
    box-shadow: 0 4px 12px rgba(0,0,0,0.12);
    border-bottom: 2px solid #ffffff;
  }
  
`;
