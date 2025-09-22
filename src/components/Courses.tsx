import { useState } from "react";
import { Container, CourseCard, CourseTitle, ShowButton, CertificateFrame } from "../styles/CoursesStyles";

const courses = [
  {
    name: "Html e Css",
    certificate: "/PDF/html-css-certificado.pdf"
  },
  {
    name: "JavaScript",
    certificate: "/pdf/js-certificado.pdf"
  },
  {
    name: "React",
    certificate: "/pdf/react-certificado.pdf"
  },
  {
    name: "Git",
    certificate: "/pdf/git-certificado.pdf"
  }
];

export function Courses() {
  const [selectedCertificate, setSelectedCertificate] = useState<string | null>(null);

  return (
    <Container>
      <h1>Meus Cursos</h1>
      {courses.map((course) => (
        <CourseCard key={course.name}>
          <CourseTitle>{course.name}</CourseTitle>
          <ShowButton onClick={() => setSelectedCertificate(course.certificate)}>
            Ver Certificado
          </ShowButton>
        </CourseCard>
      ))}
      {selectedCertificate && (
        <CertificateFrame>
          <iframe
            src={selectedCertificate}
            width="100%"
            height="500px"
            title="Certificado"
          />
          <ShowButton onClick={() => setSelectedCertificate(null)}>
            Fechar
          </ShowButton>
        </CertificateFrame>
      )}
    </Container>
  );
}
