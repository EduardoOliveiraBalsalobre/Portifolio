import {
  Container,
  ProfileSection,
  ProfileImage,
  ProfileContent,
  ProfileTitle,
  ProfileText,
  Title,
  Text
} from "../styles/BiographyStyles";

export function Biography() {
  return (
    <Container>
      <ProfileSection>
      <ProfileImage
        src="../../public/img/foto-edu.jpg"
        alt="Minhafoto"
/>
        <ProfileContent>
          <ProfileTitle>Eu</ProfileTitle>
          <ProfileText>
            Olá! Meu nome é Eduardo, estudante de tecnologia dedicado e sempre buscando novos desafios para crescer profissionalmente.
          </ProfileText>
        </ProfileContent>
      </ProfileSection>
      <Title>Biografia</Title>
      <Text>
         Eduardo Oliveira tem 17 anos e desde cedo demonstrou curiosidade pelo mundo da tecnologia. Aos 14 anos, teve seu primeiro contato com a programação e ficou fascinado pela possibilidade de criar soluções através de linhas de código. Desde então, dedica-se a aprender linguagens como Python e JavaScript, além de se aprofundar em lógica de programação e desenvolvimento de software.

Na escola, Eduardo é reconhecido por sua facilidade em lidar com informática e por ajudar colegas em projetos relacionados à tecnologia. Ele também investe seu tempo livre em cursos online, fóruns de programação e na criação de pequenos projetos pessoais, como sites, jogos e aplicativos simples.

Determinado e dedicado, Eduardo sonha em se tornar um programador profissional, capaz de participar de grandes projetos tecnológicos. Seu objetivo é não apenas trabalhar na área, mas também, no futuro, criar sua própria startup. Para ele, cada novo aprendizado representa um passo a mais rumo à realização desse sonho.
      </Text>
    </Container>
  );
}