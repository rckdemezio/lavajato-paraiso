# Lava Jato e Borracharia Paraíso

Landing page em pt-BR para pedidos de orçamento em Palmeira dos Índios, AL.

## Desenvolvimento

Use Node 24.x e npm. Rode `npm ci`, copie `.env.example` para `.env.local` se precisar alterar os padrões e execute `npm run dev`. Para testar a versão de produção, rode `npm run lint`, `npm run build` e `npm start`.

## Mapa por sessão

- A — App Router, fontes e tokens em `src/app`, dados em `src/data/paraiso.ts`, configuração e mensagens em `src/lib`. Página inicial provisória com contato funcional.
- B — Cena procedural em `src/three/ParaisoScene.ts` e alternativa estática.
- C — Cabeçalho, abertura e processo com ScrollTrigger.
- D — Serviços, diferencial, localização, FAQ, rodapé, SEO e acessibilidade.
- Encerramento — Medições mobile e revisão do deploy. Tamanho do chunk 3D ainda indisponível até a integração.

## Conteúdo

Em `src/data/paraiso.ts`, mantenha slugs únicos e use somente `confirmedServices` nas telas. Confirme categoria, título, descrição e itens antes de ativar um serviço. Preencha o tempo opcional apenas com autorização. O valor depende da avaliação. Edite `hours` em formato de 24 horas e confira os textos de dias da semana se a escala mudar. O intervalo é formatado automaticamente.

O JPEG original está em `public/images/lava-jato.jpeg`. O PNG anexado está em `public/images/emblema.png`. Referências de design no Stitch e no [Figma](https://www.figma.com/design/1ukMP91hg3zmm7yGEvdXxk/?node-id=0-1). Consultas complementares em [AI for UI](https://aiforui.dev/skills) e [img2threejs](https://img2threejs.org/skill).

## Checklist Vercel

- [ ] Importar como Next.js, raiz do repositório, Node 24.x, instalação com npm ci e build com npm run build.
- [ ] Verificar NEXT_PUBLIC_WHATSAPP_NUMBER. Padrão 5582982109350, com 55, DDD e número sem pontuação.
- [ ] Definir NEXT_PUBLIC_MAPS_URL ou testar a busca automática pelo endereço completo.
- [ ] Configurar o domínio e NEXT_PUBLIC_SITE_URL com origem HTTPS. O padrão local é http://localhost:3000. Refazer o build após alterar variáveis públicas.
- [ ] Conferir mensagens, ligação, mapa, teclado, movimento reduzido, canonical, imagem social, robots e sitemap no domínio final.

## Medição mobile

No Chrome sem extensões, abra a página de produção e execute Lighthouse em modo navegação, dispositivo móvel, três vezes com armazenamento limpo. Registre as medianas de desempenho (meta 90), acessibilidade e SEO (95), LCP abaixo de 2,5 s e CLS abaixo de 0,1. Teste as interações no painel Performance e acompanhe INP em campo (meta abaixo de 200 ms). Em Network, filtre JS e identifique os arquivos carregados ao iniciar a cena, registrando tamanho original e transferido.

## Pendências do dono

- TODO_PREENCHER — Confirmar significado e categoria de “conserto de painel de carro e moto”. O slug conserto-painel segue oculto e a categoria é provisória.
- TODO_PREENCHER — Link direto do Google Maps (NEXT_PUBLIC_MAPS_URL).
- TODO_PREENCHER — Domínio de produção (NEXT_PUBLIC_SITE_URL).
- TODO_PREENCHER — Redes sociais, se houver.
- TODO_PREENCHER — Tempos estimados por serviço, caso queira exibir.
