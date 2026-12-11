# OHLA — Relatório da rodada 03

A direção visual, as rotas, o formulário CRM e os destinos existentes dos CTAs foram preservados. As mudanças desta rodada estão descritas abaixo.

| Item | Situação | Resultado |
| --- | --- | --- |
| 01 | Concluído | Menu principal e rótulos de navegação em Title Case. |
| 02 | Concluído | Fotografia existente de Brickell, Miami, no lugar da composição artificial anterior. Não foi criada uma fotografia nova. |
| 03 | Concluído | O cenário da Home agora representa Miami, Flórida. |
| 04 | Concluído | Título com entrelinha e área de texto que preservam todas as letras, incluindo Virtually. |
| 05 | Concluído | Since 1998 substituído por I-20 Issuing School, compatível com a página institucional Visa & I-20. |
| 06 | Concluído | Menu já apresentava os campi corretos. Boca Raton também foi removida das abas de localização de General e Academic, mantendo Orlando Celebration. |
| 07 | Concluído | Título English Proficiency Levels e diagrama com rótulos textuais completos, rolagem horizontal no mobile e ampliação. |
| 08 | Concluído | Semi-Intensive com Monday to Thursday e quatro dias, preservando 20 lessons e 14 hours per week. |
| 09 | Validado, já correto | A revisão dos cards do Intensive confirmou um check por item e alinhamento no mobile. |
| 10 | Concluído | From English to Global Education. |
| 11 | Concluído | 1. Choose a University, 2. Submit Your Application e 3. Plan Your University Path. |
| 12 | Concluído | Homestay – Miami. A correspondência foi confirmada pelo conteúdo de host family e pela imagem homestay existentes. |
| 13 | Concluído | O H1 e os metadados já estavam corretos. O título interno Residence foi corrigido para Enrollment Process. |
| 14 | Parcial, aguarda cliente | As etapas oficiais existentes para grupos foram preservadas e identificadas como For group enrollments. O processo individual precisa de confirmação. |
| 15 | Concluído | What’s Included foi extraído para um componente reutilizável, colocado após o banner de Youth Camps Overview e removido de Enrollment Process. |
| 16 | Concluído | Movimento circular removido apenas de Virtual Campus. Cards com flutuação vertical de 5 px em sete segundos, desativada com prefers-reduced-motion. |
| 17 | Concluído | Nome OHLA Online Pathway Program e copy literal de 100+ universidades nos Estados Unidos, Canadá e Europa. Carga horária de 10 hours per week preservada. |
| 18 | Parcial, aguarda cliente | A tabela em BRL de Private Lessons foi retirada da exibição. Os arquivos disponíveis também usam BRL. Nenhum valor foi convertido ou relabelado como USD. A página direciona à confirmação de preços em USD. |
| 19 | Pendente de conteúdo oficial | Os materiais encontrados têm somente o banner e quatro destaques de Business English. O conteúdo já existente foi preservado. Não há dados suficientes para completar o programa. |
| 20 | Parcial, aguarda cliente | Exam Preparation Online perdeu as referências a campi e as tabelas presenciais, além de condições comerciais e periodicidades sem confirmação online. Disponibilidade, requisitos, horários e preços online ainda precisam de validação. |

## Informações necessárias da cliente

- Processo oficial de inscrição individual e familiar em Youth Camps.
- Tabela oficial em USD de Private Lessons, incluindo matrícula, plataforma e pacotes.
- Conteúdo completo e aprovado de Business English Online.
- Disponibilidade, requisitos, horários, preços e condições de Exam Preparation Online.

## Páginas impactadas

Home, navegação global, General English, Academic English, Semi-Intensive, Higher Education, Youth Camps Overview, Youth Camps Accommodation, Youth Camps Enrollment Process, Virtual Campus, Online Pathway, Private Lessons e Exam Preparation Online. Intensive foi conferido visualmente.

## Verificação

Build de produção aprovado. 25 testes automatizados aprovados, incluindo os cenários da rodada 03 em 390, 768 e 1440 px. O verificador da exportação conferiu 48 páginas e seus links e assets locais.

Revisão visual em 390, 768 e 1440 px para o novo banner da Home, o gráfico de níveis, os checks do Intensive e os cards de Virtual Campus. Os rótulos do gráfico podem ser rolados e ampliados no mobile.

Os testes foram atualizados para os destinos vigentes dos CTAs, o redirecionamento de Apply e a presença dos vídeos de depoimentos. A checagem de Exam Preparation Online confirma a ausência das referências presenciais.

As atualizações recentes do protótipo foram preservadas e sincronizadas com a branch: CTAs para WhatsApp, telefone e rodapé, menus e vídeos de depoimentos. Nenhuma dessas decisões recentes foi revertida por esta rodada.

## Arquivos alterados

- src/app/programs/university-pathway/higher-education/page.tsx
- src/app/study-online/Campus.module.css
- src/app/study-online/exam-preparation/page.tsx
- src/app/study-online/page.tsx
- src/app/study-online/pathway/page.tsx
- src/app/youth-camp/accommodation/page.tsx
- src/app/youth-camp/enrollment-process/page.tsx
- src/app/youth-camp/page.tsx
- src/components/english-courses/CourseFees.tsx
- src/components/english-courses/Courses.module.css
- src/components/english-courses/LevelDiagram.tsx
- src/components/home/Hero.tsx
- src/components/home/HomeHero.module.css
- src/components/online-programs/LessonPage.tsx
- src/config/navigation.ts
- src/data/english-courses.ts
- src/data/menus.ts
- tests/client-adjustments.spec.ts
- src/app/youth-camp/Included.tsx
- tests/round-three.spec.ts
- docs/round-03-review.md
