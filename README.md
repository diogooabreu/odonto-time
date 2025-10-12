# OdontoTime

# Sobre o app

OdontoTime é um aplicativo móvel para gerenciar consultas em consultórios odontológicos. O objetivo é facilitar o agendamento de consultas, acompanhamento do histórico de pacientes, tal como vizualização das ações já realizadas pelo dentista.

### Link para o vídeo no Youtube

- https://youtu.be/dJfWlwqzZSoV=

### Funcionalidades prioritárias (para implementação inicial)

- [ ] Cadastro e login de usuários (pacientes, dentistas e administradores)
- [ ] Tela de agendamento de consultas (escolha de data, hora e dentista)
- [ ] Tela de visualização de agendamentos futuros
- [x] Tela de histórico de consultas e procedimentos realizados
- [x] Perfil do usuário (visualização de informações básicas)

### Funcionalidades futuras (expansão do app)

- [ ] Notificações push para lembretes de consultas
- [ ] Upload de arquivos (radiografias, fotos antes/depois)
- [ ] Filtragem de consultas por data, dentista ou tipo de procedimento

## Protótipos de tela (Figma)

### [Protótipos](https://www.figma.com/design/SYIERHaNzyqLTK7sDugiJQ/OdontoTime?node-id=0-1&p=f&t=YEtJBIE1GyeSbfbC-0)

## Modelagem do banco de dados (Será usado SQLite)

### https://drive.google.com/file/d/12wbeejRC5T2coXvDtIoio7O28aKmv3E2/view?usp=sharing

## Planejamento de Sprints

### Sprint 1 – Setup e Autenticação (Semanas 1 e 2)

- [x] Criar projeto Expo com React Native
- [x] Configurar navegação (React Navigation)
- [x] Implementar telas de login e cadastro de usuários (pacientes, dentistas, administradores)
- [ ] Validar entradas básicas e navegação entre telas

### Sprint 2 – Agendamento de Consultas (Semana 3)

- [ ] Criar tela de agendamento de consultas
- [ ] Escolha de dentista, data e hora
- [ ] Implementar armazenamento local temporário ou integração inicial com banco de dados

### Sprint 3 – Visualização de Agendamentos e Histórico (Semanas 4 e 5)

- [ ] Tela de agendamentos futuros
- [x] Tela de histórico de consultas e procedimentos realizados
- [ ] Ajustes na persistência de dados

### Sprint 4 – Perfil do Usuário e Ajustes Gerais (Semana 6)

- [x] Tela de perfil do usuário
- [ ] Editar informações básicas
- [x] Implementar navegação final entre todas as telas

### Sprint 5 – Funcionalidades Extras e Refinamento (Semana 7)

- [ ] Notificações push para lembretes de consultas (opcional neste checkpoint)
- [ ] Upload de arquivos (radiografias, fotos)
- [ ] Filtragem de consultas
- [ ] Ajustes visuais, validação de UX e testes

### Sprint 6 – Revisão e Documentação Final (Semana 6)

- [ ] Revisar funcionalidades implementadas
- [ ] Atualizar README.md com links finais, checklist de funcionalidades e protótipos
- [ ] Preparar entrega final do checkpoint e possíveis demos

### Atualizações desde o último checkpoint

Recursos usados dos módulos anteriores:

- Usei rect-ative-elements para o design da tela de perfil;
- Busquei deixar o projeto bem modularizado, criando componentes variados assim que notava que aquele código estava se repetindo em algumas telas (Btn, AuthLink, Input, AppointmentCard), o próprio ScreenContainer foi criado pra definir um background padrão para toda a aplicação.
- Não usei um banco de dados real, apenas mock de dados de (visível na home, profile e em history);
- Busquei seguir um bom fluxo no git, usando uma branch para desenvolvimento (a develop) e criando features separadas; fazia as alterações nas features com base nas issues, e então fazia o merge de uma feature na develop. Para evitar algum conflito desnecessário eu fazia os PRs apenas da develop para a main, com a certeza de que não haviam bugs.
- Usei navegação tanto por stack quanto pot tabs.
- Minha estilização foi feita usando o sistema de estilos nativos de React Native (StyleSheet)
