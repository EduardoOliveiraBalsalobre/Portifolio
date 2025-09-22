# Copilot Instructions for Vite + React + TypeScript

## Estrutura e Fluxo do Projeto
- O projeto utiliza Vite como bundler, React para UI e TypeScript para tipagem.
- O código principal está em `src/`, arquivos estáticos em `public/` e configurações em `vite.config.ts`.

## Comandos Essenciais
- `npm install` — Instala dependências
- `npm run dev` — Executa servidor de desenvolvimento
- `npm run build` — Gera build de produção
- `npm run preview` — Visualiza build localmente

## Convenções do Projeto
- Componentes devem ser criados em `src/components`
- Novos módulos devem conter README.md explicativo
- Use TypeScript para tipagem forte
- Siga padrões de importação e organização do React

## Integrações e Ferramentas
- ESLint já configurado para React/TypeScript
- Plugins recomendados: `@vitejs/plugin-react`, `@vitejs/plugin-react-swc`
- Para regras extras, consulte README.md

## Boas Práticas
- Documente fluxos e decisões arquiteturais em README.md
- Atualize este arquivo se novas convenções forem adotadas
- Consulte a documentação oficial de Vite e React para dúvidas específicas

## Exemplos
- Para criar um novo componente: `src/components/MeuComponente.tsx`
- Para adicionar dependências: `npm install <pacote>`

## Referências
- [Documentação Vite](https://vitejs.dev/)
- [Documentação React](https://react.dev/)
