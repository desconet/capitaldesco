# CapitalDesco — Calculadora de Repasse FNDE

Aplicação web para simular repasses do FNDE em **Novas Turmas** e **Novos Estabelecimentos**, com parâmetros Fundeb versionados, período elegível, validações e exportação em PDF.

**Aplicação publicada:** https://desconet.github.io/capitaldesco/ (GitHub Pages)

> O README original reproduzia o prompt usado para gerar a primeira versão no Lovable. Esse prompt é histórico, não uma especificação normativa. Para cálculo, a fonte de verdade é a documentação oficial do FNDE/Fundeb, complementada por casos reais e testes automatizados.

## Princípios do projeto

- **Correção antes de conveniência:** números do FNDE não são inferidos da interface nem de prompts antigos.
- **Frontend preservado por padrão:** não há objetivo de redesenhar o produto.
- **Determinismo:** parâmetros nacionais usados no cálculo ficam versionados no repositório.
- **Fail closed:** exercício sem parâmetro cadastrado bloqueia o cálculo em vez de usar um número silenciosamente incorreto.
- **Regressão real:** exemplos já calculados pelo FNDE são protegidos por testes centavo a centavo.
- **Performance útil:** chamadas externas desnecessárias são eliminadas e dados estáveis são reutilizados em cache.

## Stack

- React 19 (SPA estática, sem servidor)
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui / Radix UI
- Bun
- jsPDF / jsPDF-AutoTable

## Estrutura relevante

~~~text
src/
  lib/
    fnde.ts              # motor de domínio e snapshots Fundeb suportados
    ibge.ts              # estados/municípios, com cache em memória
    escola.functions.ts  # consulta local da base INEP
  App.tsx                 # interface e orquestração
  main.tsx                # ponto de entrada React

tests/
  fnde.test.ts            # regras, limites e golden cases do FNDE
  ibge.test.ts            # cache e falhas da integração de localidades

docs/
  fnde-calculation.md     # especificação de cálculo, fontes e limitações
  ai-development.md       # guia AI-first de desenvolvimento

.github/workflows/
  quality.yml             # tests + typecheck + lint + build
~~~

## Desenvolvimento

Bun é o runtime/gerenciador preferencial:

~~~bash
bun install
bun run dev
~~~

### Quality gate

Antes de considerar uma alteração pronta:

~~~bash
bun run test
bun run typecheck
bun run lint
bun run build
~~~

O mesmo gate roda no GitHub Actions.

Para validação de um deploy real no navegador, existe também o workflow manual `preview-smoke`. Ele recebe uma URL temporária de preview e executa Chromium contra os dois golden cases, PDF, matrículas especiais, validação de inteiros e viewport móvel.

## Fonte de verdade do cálculo

A ordem de autoridade é:

1. atos e publicações oficiais do FNDE/Fundeb;
2. exemplos reais já calculados pelo FNDE;
3. testes automatizados;
4. implementação.

A interface e o histórico do Lovable não substituem os itens acima.

Leia [docs/fnde-calculation.md](docs/fnde-calculation.md) antes de alterar datas, períodos, VAAF, valores aluno/ano, fatores ou matrículas.

## Casos de regressão já protegidos

Entre os casos reais:

- **Simplício Mendes/PI:** R$ 722.928,00;
- **Vicentinópolis/GO:** R$ 147.248,33.

Os resultados devem continuar reproduzíveis centavo a centavo.

## Desenvolvimento com IA

O repositório foi preparado para trabalho AI-first. Um agente novo deve começar por:

1. [AGENTS.md](AGENTS.md);
2. [docs/ai-development.md](docs/ai-development.md);
3. [docs/fnde-calculation.md](docs/fnde-calculation.md), quando tocar domínio FNDE;
4. testes existentes da área alterada.

A regra é simples: **não inventar regra de negócio para fazer código ou teste passar**.

## Deploy (GitHub Pages)

O site é 100% estático (HTML/JS/CSS + `public/data`), sem dependência do Lovable.

- Hospedagem principal: Vercel (deploy automático a cada push no `main`).
- GitHub Pages (opcional): o workflow `.github/workflows/deploy-pages.yml` roda manualmente em Actions.
- Pré-requisito (uma vez): em **Settings → Pages**, escolha **Source: GitHub Actions**.
- O build usa `BASE_PATH=/capitaldesco/`. Para domínio próprio, troque para `/`.
- Build local equivalente: `BASE_PATH=/capitaldesco/ bun run build` (saída em `dist/`).
- **Vercel:** importe o repositório em vercel.com/new. O `vercel.json` já define build (`bun run build`), saída (`dist`) e base `/`; nenhuma configuração extra é necessária.
- Também funciona em Netlify ou Cloudflare Pages: comando `bun run build`, pasta `dist`.

**Logo do PDF:** `public/capital-consultoria-logo.jpg`. Se o arquivo faltar, o PDF é gerado normalmente, apenas sem a logo.

## Atualização de parâmetros

Não substitua parâmetros históricos por valores de outro exercício.

Para atualizar o Fundeb, adicione/ajuste o snapshot explicitamente, registre a publicação oficial correspondente e acrescente testes. O procedimento e a política de snapshots estão em [docs/fnde-calculation.md](docs/fnde-calculation.md).
