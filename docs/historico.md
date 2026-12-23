# Histórico de desenvolvimento e medições

Registros por sessão. Os resultados refletem versões diferentes da página. Consulte o [README](../README.md) para executar o projeto atual.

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

### Medição da Sessão E antes da troca de imagem e da animação de entrada

Lighthouse mobile local, build de produção. Desempenho de 91, 97 e 98 nas três execuções válidas, mediana 97. Acessibilidade e SEO de 100 nas três. LCP mediano de 1,84 s e CLS de 0. Uma execução sem CSS e JavaScript por indisponibilidade dos arquivos foi descartada e repetida com uma cópia isolada do build. A auditoria de navegação não mede INP.

A roda e o runtime somaram 587.346 bytes minificados (148.571 bytes gzip). O módulo da vista explodida carrega ao abrir o painel e soma 5.031 bytes minificados (2.261 bytes gzip).

Na abertura, o pneu em SVG ocupa somente a área da roda. No celular o indicador dá lugar ao WebP após 850 ms e o primeiro gesto ativa a roda 3D. No desktop o primeiro quadro 3D dispara a transição, com saída automática em cerca de dois segundos se WebGL ou JavaScript falharem. O texto e os links permanecem disponíveis. A opção de movimento reduzido omite o indicador animado e mantém o WebP.

### Medição com a nova montagem e o pneu de abertura

Lighthouse mobile no build de produção local, três execuções. Desempenho 96, 100 e 99 (mediana 99), acessibilidade e SEO 100 nas três, LCP mediano 1,89 s e CLS 0. No celular, o custo do WebGL ocorre após o primeiro gesto e fica fora da auditoria inicial de navegação.

### Versão demonstrativa

Os dados de telefone e endereço foram substituídos por informações fictícias. O contato e o mapa são locais à página; o JSON-LD descreve apenas o site, e a imagem social passa a usar o emblema. Retiradas as capturas e gravações que exibiam localização real.
