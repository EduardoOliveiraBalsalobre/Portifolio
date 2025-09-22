
import styled from "styled-components";

export const Container = styled.div`
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
`;

export const ProfileSection = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
  margin-bottom: 2rem;
  background: #f3f4f6;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
`;

export const ProfileImage = styled.img`
  width:15em;
  height:15em;
  object-fit: cover;
  border-radius: 50%;
`;

export const ProfileContent = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

export const ProfileTitle = styled.h2`
  font-size: 1.7rem;
  font-weight: bold;
  color: #000000ff
  margin-bottom: 0.5rem;
`;

export const ProfileText = styled.p`
  font-size: 1.1rem;
  color: #374151;
`;

export const Title = styled.h1`
  font-size: 2rem;
  font-weight: bold;
  color: #000000ff;
  margin-top: 2rem ;
`;

export const Text = styled.p`
  line-height: 1.8em;
  text-align: justify;
  margin-top: 1rem;
  color: #374151;
  font-size: 1rem;
`;