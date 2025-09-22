import { Routes, Route } from 'react-router-dom';
import { Biography } from './components/Biography';
import { Courses } from './components/Courses';
import { Contact } from './components/Contact';
import { ButtonLink, NavLinks } from './styles/MainStyles';

export function App() {
  return (
    <div>
    <NavLinks>
      <ButtonLink to="/">Biografia</ButtonLink>
      <ButtonLink to="/courses">Cursos</ButtonLink>
      <ButtonLink to="/contact">Contato</ButtonLink>
    </NavLinks>
    <main>
      <Routes>

          <Route path="/" element={<Biography />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/contact" element={<Contact />} />

        </Routes>
      </main>
    </div>
  );
}