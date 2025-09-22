

import { Container, SocialSection, SocialIcon, Footer, FooterText } from "../styles/ContactStyles";
import { FaLinkedin, FaGithub, FaDiscord } from "react-icons/fa";

export function Contact() {
  return (
    <Container>
      <h1>Contatos</h1>
      <SocialSection>
        
        <SocialIcon
          href="https://linkedin.com/in/eduardo-oliveira-balsalobre-920771359/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <FaLinkedin />
        </SocialIcon>
        <SocialIcon
          href="https://github.com/EduardoOliveiraBalsalobre"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <FaGithub />
        </SocialIcon>
        <SocialIcon
          href="https://discord.gg/xqXgWqGg"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Discord"
        >
          <FaDiscord />
        </SocialIcon>
       
      </SocialSection>
      <Footer>
        <FooterText>
          Eduardo Oliveira |EduardoBalsalobre@outlook.com | +55 11 96230-8641
        </FooterText>
      </Footer>
    </Container>
  );
}