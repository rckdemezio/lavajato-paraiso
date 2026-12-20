# Lava Jato e Borracharia Paraíso

Landing page em pt-BR para pedidos de orçamento em Palmeira dos Índios, AL.

## Desenvolvimento

Use Node 24.x e npm. Rode `npm ci`, copie `.env.example` para `.env.local` se precisar alterar os padrões e execute `npm run dev`. Para testar a versão de produção, rode `npm run lint`, `npm run build` e `npm start`.

## Mapa por sessão

- A — App Router, fontes e tokens em `src/app`, dados em `src/data/paraiso.ts`, configuração e mensagens em `src/lib`.
- B — Cena procedural em `src/three/ParaisoScene.ts` e alternativa estática.
- C — Cabeçalho, abertura e processo com ScrollTrigger.
- D — Serviços, diferencial, localização, FAQ, rodapé, SEO e acessibilidade.
- Encerramento — Medições mobile e revisão do deploy. Confirmar os indicadores novamente no domínio definitivo.

## Conteúdo

A fonte de dados é `src/data/paraiso.ts`.

1. Para cadastrar um serviço, use `service(slug, detalhes)` com slug único e estável. Defina `category` como `lava-jato` ou `borracharia`, preencha `title`, `summary` e `includes` e mantenha `confirmed: false` até a confirmação do dono. Use `confirmedServices` nas telas e nos links. O título também entra na mensagem de orçamento.
2. Para exibir a duração, informe `estimatedTime` nos detalhes apenas após confirmação. Se ausente ou vazio, o cartão omite o campo. O orçamento é feito na avaliação. Reserve `highlight: true` para o diferencial e confira a chamada de destaque em `ServicesSection.tsx`.
3. Para mudar o horário, altere `hours.opens` e `hours.closes` no formato de 24 horas HH:MM. A página, o FAQ e o JSON-LD usam os mesmos horários. Se mudarem os dias, atualize `hours.days` com os nomes do schema.org e ajuste os textos no FAQ, em `HeroSection.tsx`, em `LocationFaqSection.tsx` e na descrição de `page.tsx`.
4. Rode o lint e o build. Confira os cartões e os links pré-preenchidos sem enviar mensagens. Compare o horário publicado com o JSON-LD no HTML da rota principal.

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

## Sessão B — roda procedural

Acesse [o teste local](http://localhost:3000/teste-3d) após iniciar o servidor. A rota tem metadados de não indexação. Os botões Abertura, Espuma, Acabamento e Pneu selecionam respectivamente `hero`, `foam`, `finish` e `tire`. O controle percorre o progresso de 0 a 1. A página principal compartilha a mesma implementação desde a Sessão C.

- `src/components/Wheel.tsx` reserva um quadrado e exibe o WebP transparente capturado da própria roda. A preferência de movimento reduzido evita o carregamento inicial do módulo 3D.
- `src/components/WheelRuntime.tsx` cria um canvas por montagem. Ao trocar de etapa, preserva a instância. Sem contexto WebGL 2 ou em caso de perda, a imagem continua disponível.
- `src/three/contract.ts` define a API. `src/three/ParaisoScene.ts` controla câmera, iluminação, partículas e descarte. `src/three/wheel.ts` contém a geometria sem modelos externos.
- O teto é de 30 quadros por segundo, com DPR de até 1,5 abaixo de 768 px e 2 nas demais larguras. A cena pausa fora da área visível e com a aba oculta.
- Na inspeção do canvas, `data-triangles` e `data-points` mostram as contagens de `renderer.info.render`. A roda usa 19.360 triângulos, incluindo as instâncias. A espuma usa 72 pontos durante a etapa e a transição de saída, sem triângulos adicionais.

### Tamanho do 3D no build da Sessão B

O manifesto `.next/react-loadable-manifest.json` associa três arquivos a `WheelRuntime`. A soma dos tamanhos minificados é **586.679 bytes** (572,9 KiB). Com `node:zlib.gzipSync` aplicado por arquivo, a soma é **148.350 bytes** (144,9 KiB). A transferência real depende da compressão do servidor. Esses números excluem o WebP e o código comum da página.

| Arquivo | Bytes | Bytes gzip |
| --- | ---: | ---: |
| Three.js b536a0f1 | 356.644 | 84.397 |
| Three.js bd904a5c | 223.014 | 60.748 |
| Cena 813 | 7.021 | 3.205 |

## Sessão C — abertura e rolagem

- `SiteHeader.tsx` e `BrandMark.tsx` usam navegação por âncoras e um diálogo modal no celular. Teste Tab, Shift+Tab, Esc e a volta do foco ao botão.
- `sections/HeroSection.tsx` entrega título, horário, subtítulo e links no HTML estático. `Wheel.tsx` aguarda uma pintura antes de carregar o módulo com `next/dynamic` e SSR desativado.
- `ScrollWheel.tsx` usa GSAP e ScrollTrigger para alternar os estágios. `WheelRuntime.tsx` move o mesmo canvas entre a abertura e `sections/ProcessSection.tsx`. A lista é estática sob movimento reduzido. Verifique também a rolagem inversa e a mudança de largura da janela.
- A Sessão D substituiu as versões compactas de Serviços, Diferencial e Localização.

### JavaScript da página principal

Medição de produção com webpack. O JS inicial inclui os scripts externos do HTML de `/` usados pelo Chrome, incluindo o runtime compartilhado. Os módulos adicionais vêm de `.next/react-loadable-manifest.json`. A soma usa cada arquivo uma vez, com gzip padrão do Node por arquivo. HTML, dados inline, CSS, imagens, fontes e polyfills legados estão fora da conta. Os módulos assíncronos podem ser baixados logo após a hidratação.

| Grupo | Bytes minificados | Bytes gzip |
| --- | ---: | ---: |
| Inicial, incluindo Next e React | 480.183 | 144.547 |
| GSAP e ScrollTrigger | 115.149 | 45.704 |
| Cena 3D e Three.js | 586.881 | 148.413 |
| Total com animações | 1.182.213 | 338.664 |

## Sessão D — conteúdo e descoberta local

- `src/components/sections/ServicesSection.tsx` agrupa os cartões confirmados e a chamada do diferencial. `LocationFaqSection.tsx` reúne a localização, o FAQ e o rodapé. `Faq.tsx` e `FloatingContact.tsx` cuidam das interações.
- `src/lib/afterPaint.ts` adia os módulos de movimento. Three carrega após a pintura com movimento permitido. GSAP e ScrollTrigger são solicitados quando o processo se aproxima da tela.
- `src/app/page.tsx` gera os metadados e os dados estruturados AutoRepair. A capa social fica em `public/capa.png` (1200 × 630). Verifique `/robots.txt`, `/sitemap.xml`, o ícone e a capa no endereço publicado. O sitemap contém apenas a página principal.
- Antes de publicar, defina NEXT_PUBLIC_SITE_URL com o domínio real e refaça o build. Sem essa variável, os endereços absolutos de SEO apontam para localhost.

### Medições da Sessão D

Build local de produção, Lighthouse 13.9.1 mobile, três execuções independentes.

| Métrica | 1 | 2 | 3 | Mediana |
| --- | ---: | ---: | ---: | ---: |
| Desempenho | 97 | 98 | 99 | 98 |
| Acessibilidade | 100 | 100 | 100 | 100 |
| SEO | 100 | 100 | 100 | 100 |
| LCP (s) | 2,14 | 1,89 | 1,74 | 1,89 |
| CLS | 0 | 0 | 0 | 0 |

O relatório de navegação não forneceu INP. Em uma sessão separada de Chrome com largura de 390 px, WebGL por software e cinco interações automatizadas (menu, Esc e três perguntas), a biblioteca web-vitals mediu **192 ms**. O INP de usuários reais ainda precisa ser acompanhado após a publicação.

No mesmo teste, a primeira pintura ocorreu em 296 ms. As requisições da cena começaram em 310,5 ms e as de GSAP em 4,43 s durante a rolagem. O JS inicial somou 145.737 bytes gzip, o GSAP com ScrollTrigger 45.704 bytes e a cena 148.413 bytes (586.881 bytes minificados).

## Sessão E — acabamento e fotos

A cena usa o mesmo canvas no hero, na borracharia e no processo. O giro acompanha a rolagem e conserva a pinça fixa. Three aguarda a primeira pintura e, no celular, a primeira interação ou rolagem. GSAP carrega na aproximação da borracharia. Com movimento reduzido a roda fica estática. A fachada do mapa é uma textura CSS decorativa. Apenas o botão “Carregar Google Maps” cria o iframe, usando o endereço do cadastro. “Abrir no mapa” continua usando NEXT_PUBLIC_MAPS_URL quando configurada.

### Como publicar fotos

- TODO_PREENCHER — Solicitar ao dono fotos autorizadas de uma mesma lavagem, antes e depois, com enquadramento equivalente. Salvar em `public/images/antes-depois/antes.webp` e `public/images/antes-depois/depois.webp`. Usar a mesma proporção, de preferência 4:3. Sem o par completo, a produção usa uma ilustração de banco. Com o par completo o controle aceita arraste, toque e setas do teclado.
- TODO_PREENCHER — Solicitar fotos autorizadas do local. Salvar em WebP em `public/images/galeria/`. Em `src/components/Photos.tsx`, adicionar ao vetor `gallery` um objeto por arquivo com `file` (nome com extensão) e `alt` (descrição fiel da imagem). A galeria só aparece em produção quando existe ao menos uma foto cadastrada e presente.
- Os espaços marcados para teste aparecem somente com `npm run dev`. Depois de adicionar as imagens, refazer o build e conferir no desktop e no celular. Evitar colocar material não autorizado em `public`, pois os arquivos são acessíveis diretamente.

A montagem autorizada do painel e do porta-copos fica em `public/images/antes-depois/interior.png`. O componente `Interior.tsx` usa Next Image para entregar os dois pares em janelas separadas, com ampliação e troca pelo teclado. Os recortes de exibição pressupõem a composição original de 941 × 1672. Esta foto não comprova lavagem de bancos nem conserto de painel.

O botão “Explorar painel em 3D” carrega `Dashboard.tsx` sob demanda. A varredura parte do painel da foto e projeta camadas vetoriais em profundidade. A vista explodida é uma ilustração e não serve como orientação de desmontagem. Ao trocar a montagem, recalibre o enquadramento em `Interior.tsx` e os contornos do desenho em `Dashboard.tsx`. Com movimento reduzido a projeção abre na posição final e o controle manual continua disponível.

As âncoras usam rolagem suave apenas quando o navegador permite movimento. No celular, teste o menu com Tab, Shift+Tab, Esc, clique fora e o botão de fechar. A classe `close-icon` também é usada nas ampliações da galeria de comparações.

### Medição da Sessão E antes da troca de imagem e da animação de entrada

Lighthouse mobile local, build de produção. Desempenho de 91, 97 e 98 nas três execuções válidas, mediana 97. Acessibilidade e SEO de 100 nas três. LCP mediano de 1,84 s e CLS de 0. Uma execução sem CSS e JavaScript por indisponibilidade dos arquivos foi descartada e repetida com uma cópia isolada do build. A auditoria de navegação não mede INP.

A roda e o runtime somaram 587.346 bytes minificados (148.571 bytes gzip). O módulo da vista explodida carrega ao abrir o painel e soma 5.031 bytes minificados (2.261 bytes gzip).

Na abertura, o pneu em SVG ocupa somente a área da roda. No celular o indicador dá lugar ao WebP após 850 ms e o primeiro gesto ativa a roda 3D. No desktop o primeiro quadro 3D dispara a transição, com saída automática em cerca de dois segundos se WebGL ou JavaScript falharem. O texto e os links permanecem disponíveis. A opção de movimento reduzido omite o indicador animado e mantém o WebP.

### Medição com a nova montagem e o pneu de abertura

Lighthouse mobile no build de produção local, três execuções. Desempenho 96, 100 e 99 (mediana 99), acessibilidade e SEO 100 nas três, LCP mediano 1,89 s e CLS 0. No celular, o custo do WebGL ocorre após o primeiro gesto e fica fora da auditoria inicial de navegação.
