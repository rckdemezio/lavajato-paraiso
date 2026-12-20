# Lava Jato e Borracharia Paraíso

Página de serviços para o Lava Jato e Borracharia Paraíso, em Palmeira dos Índios, AL. O visitante escolhe o serviço, vê o antes e depois do interior do carro e abre o WhatsApp com o pedido de orçamento já preenchido.

![Página inicial no desktop com o botão de orçamento e a roda 3D](docs/media/desktop-inicio.png)

**Demonstrações em vídeo** · [Desktop em MP4](https://raw.githubusercontent.com/rckdemezio/lavajato-paraiso/main/docs/media/paraiso-desktop.mp4) · [Celular em MP4](https://raw.githubusercontent.com/rckdemezio/lavajato-paraiso/main/docs/media/paraiso-mobile.mp4)

## Resultado em produção

[Site publicado](https://lavajato-paraiso.vercel.app) · [Relatório PageSpeed Insights (mobile)](https://pagespeed.web.dev/analysis/https-lavajato-paraiso-vercel-app/3klocy7xx9mtmcjbeevkg6?form_factor=mobile)

| Auditoria mobile — 20/12/2026 | Pontuação |
|---|---:|
| Desempenho | 100/100 |
| Acessibilidade | 100/100 |
| Práticas recomendadas | 100/100 |
| SEO | 100/100 |
| Navegação agêntica | 2/2 |

Resultado de uma execução do PageSpeed Insights apresentada pelo desenvolvedor. São métricas de laboratório, não garantias de desempenho em campo, segurança ou posicionamento em buscas.

## Experiência no celular

| Abertura | Navegação | Painel em 3D | Processo |
|:---:|:---:|:---:|:---:|
| ![Início e orçamento](docs/media/mobile-inicio.png) | ![Menu de seções](docs/media/mobile-menu.png) | ![Vista explodida ilustrativa](docs/media/mobile-painel.png) | ![Roda e etapas do processo](docs/media/mobile-processo.png) |

<details>
<summary>Ver serviços, painel e processo no desktop</summary>

![Cartões de serviços e links para orçamento](docs/media/desktop-servicos.png)

![Vista explodida do painel a partir da foto](docs/media/desktop-painel.png)

![Roda 3D e processo de atendimento](docs/media/desktop-processo.png)

</details>

As [capturas e gravações](docs/media) foram feitas com Playwright no Chromium, em 1366 × 768 e 412 × 892. Os vídeos mostram o build local de produção, sem áudio. A vista explodida do painel é uma ilustração baseada na foto.

## Executar localmente

Use **Node.js 24.x** e **npm**.

```bash
git clone https://github.com/rckdemezio/lavajato-paraiso.git
cd lavajato-paraiso
npm ci
npm run dev
```

Abra a [página inicial](http://localhost:3000). Para validar a versão de produção, encerre o servidor de desenvolvimento e execute os comandos abaixo.

```bash
npm run lint
npm run build
npm start
```

## Configuração

O projeto funciona com os valores padrão. Para sobrescrevê-los, copie [`.env.example`](.env.example) para `.env.local`. As variáveis públicas são incorporadas no build.

| Variável | Uso | Padrão |
|---|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Número com código do país e DDD | `5582982109350` |
| `NEXT_PUBLIC_MAPS_URL` | Destino de “Abrir no mapa” | Busca pelo endereço cadastrado |
| `NEXT_PUBLIC_SITE_URL` | Canonical, sitemap, JSON-LD e compartilhamento | localhost em desenvolvimento; domínio Vercel em produção |

**Antes de publicar na Vercel**, defina o domínio HTTPS em `NEXT_PUBLIC_SITE_URL` e refaça o build. A publicação do código no GitHub é independente da configuração do domínio.

## Estrutura do projeto

| Diretório | Responsabilidade |
|---|---|
| [src/app](src/app) | Next.js App Router, estilos Tailwind, metadados e rotas |
| [src/components](src/components) | Seções, menu, FAQ, fotos e controles acessíveis |
| [src/data](src/data) | Serviços, dados do estabelecimento e textos aprovados |
| [src/lib](src/lib) | Configuração, links de WhatsApp e carregamento após a pintura |
| [src/three](src/three) | Roda procedural, câmera, partículas e ciclo de vida do WebGL |
| [public/images](public/images) | Logotipos, fotos e imagem estática da roda |

## Desempenho e acessibilidade

O HTML inicial inclui o texto e os links de orçamento. No celular, o primeiro gesto ativa o WebGL. A preferência por movimento reduzido mantém a roda estática. O mapa só é solicitado após o toque.

| Lighthouse mobile | Desempenho | Acessibilidade | SEO | LCP | CLS |
|---|---:|---:|---:|---:|---:|
| Mediana local de três execuções | 99 | 100 | 100 | 1,89 s | 0 |

A auditoria inicial não inclui o custo do primeiro gesto no celular. O [histórico técnico](docs/historico.md) registra a evolução da cena e as medições anteriores.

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

## Interações e imagens

A cena usa o mesmo canvas no hero, na borracharia e no processo. O giro acompanha a rolagem e conserva a pinça fixa. Three aguarda a primeira pintura e, no celular, a primeira interação ou rolagem. GSAP carrega na aproximação da borracharia. Com movimento reduzido a roda fica estática. A fachada do mapa é uma textura CSS decorativa. Apenas o botão “Carregar Google Maps” cria o iframe, usando o endereço do cadastro. “Abrir no mapa” continua usando NEXT_PUBLIC_MAPS_URL quando configurada.

### Como publicar fotos

- TODO_PREENCHER — Solicitar ao dono fotos autorizadas de uma mesma lavagem, antes e depois, com enquadramento equivalente. Salvar em `public/images/antes-depois/antes.webp` e `public/images/antes-depois/depois.webp`. Usar a mesma proporção, de preferência 4:3. Sem o par completo, a produção usa uma ilustração de banco. Com o par completo o controle aceita arraste, toque e setas do teclado.
- TODO_PREENCHER — Solicitar fotos autorizadas do local. Salvar em WebP em `public/images/galeria/`. Em `src/components/Photos.tsx`, adicionar ao vetor `gallery` um objeto por arquivo com `file` (nome com extensão) e `alt` (descrição fiel da imagem). A galeria só aparece em produção quando existe ao menos uma foto cadastrada e presente.
- Os espaços marcados para teste aparecem somente com `npm run dev`. Depois de adicionar as imagens, refazer o build e conferir no desktop e no celular. Evitar colocar material não autorizado em `public`, pois os arquivos são acessíveis diretamente.

A montagem autorizada do painel e do porta-copos fica em `public/images/antes-depois/interior.png`. O componente `Interior.tsx` usa Next Image para entregar os dois pares em janelas separadas, com ampliação e troca pelo teclado. Os recortes de exibição pressupõem a composição original de 941 × 1672. Esta foto não comprova lavagem de bancos nem conserto de painel.

O botão “Explorar painel em 3D” carrega `Dashboard.tsx` sob demanda. A varredura parte do painel da foto e projeta camadas vetoriais em profundidade. A vista explodida é uma ilustração e não serve como orientação de desmontagem. Ao trocar a montagem, recalibre o enquadramento em `Interior.tsx` e os contornos do desenho em `Dashboard.tsx`. Com movimento reduzido a projeção abre na posição final e o controle manual continua disponível.

As âncoras usam rolagem suave apenas quando o navegador permite movimento. No celular, teste o menu com Tab, Shift+Tab, Esc, clique fora e o botão de fechar. A classe `close-icon` também é usada nas ampliações da galeria de comparações.

## Checklist Vercel

- [ ] Importar como Next.js, raiz do repositório, Node 24.x, instalação com npm ci e build com npm run build.
- [ ] Verificar NEXT_PUBLIC_WHATSAPP_NUMBER. Padrão 5582982109350, com 55, DDD e número sem pontuação.
- [ ] Definir NEXT_PUBLIC_MAPS_URL ou testar a busca automática pelo endereço completo.
- [ ] Configurar o domínio e NEXT_PUBLIC_SITE_URL com origem HTTPS. O padrão em desenvolvimento é http://localhost:3000; em produção, https://lavajato-paraiso.vercel.app. Refazer o build após alterar variáveis públicas.
- [ ] Conferir mensagens, ligação, mapa, teclado, movimento reduzido, canonical, imagem social, robots e sitemap no domínio final.

## Medição mobile

No Chrome sem extensões, abra a página de produção e execute Lighthouse em modo navegação, dispositivo móvel, três vezes com armazenamento limpo. Registre as medianas de desempenho (meta 90), acessibilidade e SEO (95), LCP abaixo de 2,5 s e CLS abaixo de 0,1. Teste as interações no painel Performance e acompanhe INP em campo (meta abaixo de 200 ms). Em Network, filtre JS e identifique os arquivos carregados ao iniciar a cena, registrando tamanho original e transferido.

## Pendências do dono

- TODO_PREENCHER — Confirmar significado e categoria de “conserto de painel de carro e moto”. O slug conserto-painel segue oculto e a categoria é provisória.
- TODO_PREENCHER — Link direto do Google Maps (NEXT_PUBLIC_MAPS_URL).
- Instagram oficial integrado ao rodapé e ao JSON-LD.
- TODO_PREENCHER — Tempos estimados por serviço, caso queira exibir.
