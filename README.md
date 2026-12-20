# Lava Jato e Borracharia Paraíso

Landing page em pt-BR para pedidos de orçamento em Palmeira dos Índios, AL.

## Desenvolvimento

Use Node 24.x e npm. Rode `npm ci`, copie `.env.example` para `.env.local` se precisar alterar os padrões e execute `npm run dev`. Para testar a versão de produção, rode `npm run lint`, `npm run build` e `npm start`.

## Mapa por sessão

- A — App Router, fontes e tokens em `src/app`, dados em `src/data/paraiso.ts`, configuração e mensagens em `src/lib`. Página inicial provisória com contato funcional.
- B — Cena procedural em `src/three/ParaisoScene.ts` e alternativa estática.
- C — Cabeçalho, abertura e processo com ScrollTrigger.
- D — Serviços, diferencial, localização, FAQ, rodapé, SEO e acessibilidade.
- Encerramento — Medições mobile e revisão do deploy. Repetir a medição do 3D após a integração na página principal.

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
- Os destinos Serviços, Diferencial e Localização já estão disponíveis em formato compacto em `src/app/page.tsx`. A Sessão D completa essas seções.

### JavaScript da página principal

Medição de produção com webpack. O JS inicial inclui os scripts externos do HTML de `/` usados pelo Chrome, incluindo o runtime compartilhado. Os módulos adicionais vêm de `.next/react-loadable-manifest.json`. A soma usa cada arquivo uma vez, com gzip padrão do Node por arquivo. HTML, dados inline, CSS, imagens, fontes e polyfills legados estão fora da conta. Os módulos assíncronos podem ser baixados logo após a hidratação.

| Grupo | Bytes minificados | Bytes gzip |
| --- | ---: | ---: |
| Inicial, incluindo Next e React | 480.183 | 144.547 |
| GSAP e ScrollTrigger | 115.149 | 45.704 |
| Cena 3D e Three.js | 586.881 | 148.413 |
| Total com animações | 1.182.213 | 338.664 |
