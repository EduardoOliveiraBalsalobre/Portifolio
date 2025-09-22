import styled from "styled-components";

export const Container = styled.div`
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
`;

export const CourseCard = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #f3f4f6;
  border-radius: 8px;
  padding: 1rem 2rem;
  margin-bottom: 1.5rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
`;

export const CourseTitle = styled.h2`
  font-size: 1.2rem;
  color: #000000c8;
  font-weight: bold;
`;

export const ShowButton = styled.button`
  padding: 0.5em 1.2em;
  background: #000000c8;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background: #000000ff;
  }
`;

// Sobreposição do certificado
export const CertificateFrame = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9999;
  width: 100vw;
  height: 100vh;
  background: rgba(30, 30, 30, 0.85);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  iframe {
    border-radius: 8px;
    box-shadow: 0 4px 24px rgba(0,0,0,0.25);
    background: #fff;
    border: none;
    width: 95vw;
    height: 90vh;
    margin-bottom: 1.5rem;
  }
`;