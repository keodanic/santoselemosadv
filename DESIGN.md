# DESIGN SYSTEM & ARQUITETURA MULTI-PÁGINA: Santos & Lemos Advocacia

> **REGRA OBRIGATÓRIA DE OVERRIDE DINÂMICO DE CORES:**
> Se o usuário informar uma paleta customizada no prompt, substitua os tokens de cor mantendo o contraste mínimo WCAG AA/AAA. Caso contrário, aplique exatamente a paleta padrão *Prussian Navy, Warm Ivory & Champagne* definida neste documento.

---

## 1. Dados Oficiais do Escritório (Fonte da Verdade — Centralizar em `src/data/escritorio.ts`)
- **Nome do Escritório:** `Santos & Lemos Advocacia`
- **Monograma da Marca:** `SL` (evolução minimalista em serifa editorial dentro de moldura fina `1px`, mantendo o reconhecimento imediato da marca atual no Instagram).
- **Sócias Fundadoras (Exibir ambas com igual destaque institucional):**
  1. **Dra. Jeane Santos** (`Jeane Santos da Cruz`)
     - **Registro:** `OAB/PI 19.674` (Inscrição regular — OAB Piauí, desde 2020)
     - **Formação / Especialização Verificada:** Pós-graduação em Direito Criminal, Mediação e Arbitragem de Conflitos; atuação consolidada no TJPI e TRF1.
     - **Foco no Escritório:** Direito Previdenciário, Direito de Família, Direito Cível e Direito do Consumidor, com forte atuação em soluções consensuais, mediação e estratégia processual.
  2. **Dra. Yara Lemos** (`Yara Lemos Gabriel Negreiros`)
     - **Registro:** `OAB/PI 24.235` (Inscrição regular — OAB Piauí)
     - **Atuação Verificada:** Atuação no TJPI, TJMA e TRF1 em parceria direta com a Dra. Jeane Santos.
     - **Foco no Escritório:** Direito Previdenciário, Direito de Família, Direito Cível e Direito do Consumidor, com atendimento próximo, análise documental minuciosa e acompanhamento dedicado em cada etapa.
- **4 Áreas de Atuação Oficiais:**
  1. **Direito Previdenciário (INSS):** BPC/LOAS (idoso e pessoa com deficiência), Auxílio por Incapacidade Temporária (auxílio-doença), Aposentadoria por Incapacidade Permanente, Salário-Maternidade, Aposentadorias e Pensão por Morte.
  2. **Direito de Família:** Divórcio (consensual e litigioso), Guarda Compartilhada e Unilateral, Pensão Alimentícia (fixação, revisão e execução), Tutela e Curatela, Reconhecimento e Dissolução de União Estável e Inventário.
  3. **Direito Cível:** Elaboração e revisão de contratos, ações de indenização por danos morais e materiais, cobranças, responsabilidade civil e regularização de situações patrimoniais.
  4. **Direito do Consumidor:** Cobranças indevidas, negativação abusiva (SPC/Serasa), problemas com bancos e empréstimos consignados, falhas em planos de saúde, cancelamento/atraso de voos e vícios em produtos ou serviços.
- **Endereço, Horário e Canais Oficiais:**
  - **Endereço:** `Rua Rui Barbosa, 146, Edifício Jesus Thomaz Tajra — Centro (Sul), Teresina - PI, CEP 64000-090`
  - **Abrangência:** Atendimento Presencial no Centro de Teresina – PI e **Atendimento Online para todo o Brasil**.
  - **Horário de Atendimento:** Segunda a Sexta, `09h00 às 17h00`
  - **WhatsApp Oficial (`wa.me`):** `https://wa.me/5586995064259` (Telefone formatado: `(86) 99506-4259`)
  - **Instagram Oficial:** `@santoslemosadv` (`https://www.instagram.com/santoslemosadv/`)
  - **Facebook Oficial:** `santoselemosadvocacia` (`https://www.facebook.com/santoselemosadvocacia/`)
  - **Google Maps:** `https://www.google.com/maps/place/Santos+%26+Lemos+-+Advocacia/@-5.0914895,-42.815987,17z`
- **RESTRIÇÕES CRÍTICAS DE DADOS E ÉTICA OAB (NUNCA VIOLAR):**
  - **NÃO** incluir o endereço individual do bairro Acarape (`R. São Paulo, 2568`), nem o endereço individual do Lourival Parente (`R. Quinze de Novembro, 4821`), nem o telefone antigo `(86) 99960-8809`. O site representa 100% a marca **Santos & Lemos Advocacia**.
  - **NÃO** vincular contas privadas pessoais do Instagram (`@jeanesantosadv`, `@euyarallemos`, `@yara_lemos_gabriel`) nem empresas externas sem relação jurídica.
  - **NÃO** misturar com homônimas (`Jeane Silva Santos OAB/PI 25.205`, `Jeane Rocha dos Santos OAB/PI 24.658`, cantora Yara Lemos).
  - **NÃO** inventar instituição ou ano de graduação em Direito (não confirmados nas fontes abertas).
  - **Ética OAB (Provimento 205/2021):** Tom acolhedor, claro e estritamente informativo. Proibido usar *"causa ganha"*, *"resultado garantido"*, *"consulta grátis"*, *"desconto"*, valores (`R$`) ou superlativos mercantilistas (*"as melhores advogadas"*).

---

## 2. Mapeamento Obrigatório de Fotos Reais (Zero Placeholders ou Avatares de Iniciais)
Copiar os arquivos reais de `C:\Users\Victor\ShiftTab\Shared\conteudo\` para `public/images/santos-lemos/` respeitando rigorosamente o enquadramento e a resolução de cada imagem:

1. `public/images/santos-lemos/jeane-santos.jpg` (`465x955` px — retrato corporativo de estúdio em blazer azul-marinho, mãos entrelaçadas, fundo claro limpo):
   - **Uso:** Lado esquerdo do **Díptico Editorial das Sócias na Hero (Página 1)** e retrato oficial da Dra. Jeane na **Seção As Sócias (Página 1 e Página 2)**. Aplicar `aspect-[3/4] object-cover object-top` dentro de container de largura controlada (`max-w-[340px]` por foto) para manter nitidez total sem esticar além da resolução nativa.
2. `public/images/santos-lemos/yara-lemos.jpg` (`522x958` px — retrato corporativo de estúdio em camisa social preta e calça branca, fundo claro limpo):
   - **Uso:** Lado direito do **Díptico Editorial das Sócias na Hero (Página 1)** e retrato oficial da Dra. Yara na **Seção As Sócias (Página 1 e Página 2)**. Aplicar o mesmo `aspect-[3/4] object-cover object-top` e o mesmo tratamento de moldura para criar simetria visual perfeita entre as duas sócias.
3. `public/images/santos-lemos/jeane-santos-retrato-social.jpg` (`3072x4096` px — foto em alta resolução em conjunto claro):
   - **Uso:** Opcional — pode ser reservada apenas se houver necessidade de um card secundário de atendimento; para manter **equilíbrio visual 50/50 entre as duas sócias**, priorize sempre o par de estúdio (`jeane-santos.jpg` + `yara-lemos.jpg`) que possui iluminação, fundo e postura idênticos.
- **PROIBIÇÃO DE IMAGEM:** **NUNCA** utilizar `jeane-santos-fachada.jpg` neste projeto (a placa dessa foto pertence ao escritório individual antigo *JS Jeane Santos* no bairro Acarape, com outro número de telefone). Para a seção de localização no Edifício Jesus Thomaz Tajra (Página 5), utilizar card arquitetônico limpo com endereço, referências do Centro de Teresina e botão direto para o Google Maps.

---

## 3. Filosofia Visual e Proibições Estritas (Evolução Editorial — Anti-Slop)
- **Conceito:** *Modern Editorial Legal Boutique* — mantém a identidade que elas já amam (**azul-marinho + dourado + monograma SL**), mas remove todo o peso datado: troca fundos pretos/pesados e dourado gritante por uma **base luminosa em marfim quente (`#F8F6F1`)**, **azul-marinho prussiano profundo (`#112238`)** e **ouro champagne fosco (`#C4A267`)**, com muito respiro (*whitespace*) e acolhimento feminino sofisticado.
- **PROIBIÇÕES ABSOLUTAS:**
  - NUNCA use dourado amarelo-ovo/metálico chamativo, gradientes roxos/azuis de SaaS, sombras neon, fundo `#FFFFFF` puro chapado ou fonte Inter.
  - NUNCA use `rounded-xl`, `rounded-2xl` ou `rounded-3xl` em cards, fotos ou botões. Use **cantos precisos (`rounded-[2px]` ou `rounded-none`)**.
  - NUNCA aplique `tracking` negativo em parágrafos (`<p>` e `<li>` sempre com `tracking-normal`, mínimo `16px` e `leading-relaxed` para leitura confortável do público previdenciário e familiar).
  - NUNCA use balanças da justiça genéricas, martelos 3D ou placeholders de iniciais.
- **ARQUITETURA MULTI-PÁGINA OBRIGATÓRIA (5 Páginas Independentes):**
  Navegação gerenciada pelo Header fixo e Footer (com `window.scrollTo({ top: 0, behavior: 'smooth' })` ao trocar de página e menu mobile responsivo):
  1. `INÍCIO` (Hero com Díptico das Duas Sócias, Faixa Institucional, Bloco *As Sócias* lado a lado, Grid das 4 Áreas com problemas reais traduzidos, Bloco *Presencial em Teresina & Online no Brasil*, Triagem Rápida para WhatsApp)
  2. `AS SÓCIAS` (História da parceria Santos & Lemos, perfis completos lado a lado da Dra. Jeane Santos e Dra. Yara Lemos, OABs e 3 pilares do escritório)
  3. `ÁREAS DE ATUAÇÃO` (4 painéis aprofundados alternando claro/escuro detalhando Previdenciário, Família, Cível e Consumidor + FAQ interativo em Accordion)
  4. `COMO FUNCIONA` (Jornada do cliente em 4 passos + comparativo limpo de Atendimento Presencial no Centro de Teresina e Atendimento 100% Online)
  5. `CONTATO` (Configurador interativo de atendimento conectado ao WhatsApp `(86) 99506-4259` + Ficha do Edifício Jesus Thomaz Tajra, horários e redes)

---

## 4. Paleta de Cores (Prussian Navy, Warm Ivory & Champagne — Ritmo Alternado)
Alternar seções claras em marfim quente (que trazem leveza, acolhimento e modernidade) com blocos fechados em azul-marinho prussiano (que ancoram autoridade jurídica):

- **Fundo Claro Principal (Warm Ivory):** `#F8F6F1`
- **Surface Clara Secundária (Porcelain Linen):** `#FDFCFA` com borda `1px solid #E6E1D6`
- **Surface Neutra Suave (Soft Pearl — tags e divisões sutis):** `#EFEBE2`
- **Fundo Escuro Principal (Deep Prussian Navy):** `#112238`
- **Surface Escura Secundária (Midnight Slate Navy):** `#182E4B` com borda `1px solid rgba(196, 162, 103, 0.30)`
- **Accent Principal (Sober Champagne Gold):** `#C4A267` (hover no escuro `#D6B882`)
- **Accent de Alto Contraste sobre Claro (Burnished Brass):** `#96753D` (usado para palavras em itálico, eyebrows e links sobre `#F8F6F1` garantindo leitura impecável)
- **Textos sobre Fundo Claro:**
  - Título: `#112238`
  - Corpo: `#3A4654`
  - Metadados / Legendas: `#687380`
- **Textos sobre Fundo Escuro:**
  - Título: `#F8F6F1`
  - Corpo: `#CFD7E2`
  - Metadados / Legendas: `#93A3B8`

---

## 5. Tipografia e Regras de Estilo Editorial
Importar via `next/font/google`:
- **Títulos (`h1`, `h2`, `h3`) e Monograma `SL`:** `Spectral`, pesos `400`, `500`, `600` e `italic`.
- **Corpo, Botões e Interface:** `Manrope`, pesos `400`, `500`, `600`.
- **OAB, Horários, Numeração e Tags:** `IBM Plex Mono`, pesos `400`, `500`.

### Regras Tipográficas e Visuais Obrigatórias:
1. **Itálico Champagne Editorial:** Em todo `h1` e `h2` principal, destacar 1 ou 2 palavras-chave com `<span className="italic font-normal text-[#96753D]">palavra</span>` (sobre claro) ou `text-[#C4A267]` (sobre escuro).
2. **Monograma `SL` Refinado:** Criar um componente leve `<MonogramSL />` em serifa `Spectral` (`SL` com leve sobreposição elegante dentro de um quadrado `w-9 h-9 border border-[#C4A267]/60 flex items-center justify-center`), exibido no Header, no Footer e como marca d'água sutil nos cabeçalhos internos.
3. **Ícones:** `lucide-react` com `strokeWidth={1.5}` (`ShieldCheck`, `HeartHandshake`, `Scale`, `FileCheck2`, `Users`, `MapPin`, `Phone`, `Clock`, `ArrowRight`, `ChevronDown`, `Instagram`, `Check`).

---

## 6. Especificação Detalhada das 5 Páginas

### PÁGINA 1: `INÍCIO` (7 Seções com Alternância Claro / Escuro)
1. **Top Bar + Header Fixo (`#FDFCFA/95 backdrop-blur-md border-b border-[#E6E1D6]`):**
   - **Top Bar (`#112238`, `IBM Plex Mono text-[11px] text-[#93A3B8]`):** `OAB/PI 19.674 • OAB/PI 24.235` à esquerda | `CENTRO DE TERESINA - PI • ATENDIMENTO ONLINE PARA TODO O BRASIL` à direita.
   - **Header Principal:**
     - Esquerda: `<MonogramSL />` + `SANTOS & LEMOS` (`Spectral font-medium text-lg tracking-[0.06em] text-[#112238]`) + sub-label `ADVOCACIA`.
     - Centro: 5 links (`INÍCIO`, `AS SÓCIAS`, `ÁREAS DE ATUAÇÃO`, `COMO FUNCIONA`, `CONTATO`). Link ativo com fio inferior de `2px` em `#C4A267`.
     - Direita: Telefone `(86) 99506-4259` + Botão reto `#112238` texto `#F8F6F1` (`hover:bg-[#182E4B]`): `FALAR NO WHATSAPP`.
2. **Hero Section — Díptico Editorial das Duas Sócias (`#F8F6F1`):**
   - Grid 12 colunas (`lg:grid-cols-12 gap-12 items-center py-16 lg:py-24`).
   - **Esquerda (6 cols):**
     - Eyebrow (`IBM Plex Mono text-[11px] tracking-[0.16em] text-[#96753D] uppercase`): `TERESINA - PI • ATENDIMENTO PRESENCIAL E ONLINE`
     - H1 (`Spectral text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] text-[#112238]`): `"Advocacia com <span class='italic font-normal text-[#96753D]'>acolhimento</span>, técnica e firmeza na defesa dos seus direitos"`
     - Subtítulo (`Manrope text-base md:text-[17px] text-[#3A4654] leading-relaxed tracking-normal max-w-xl`): O escritório **Santos & Lemos Advocacia** une a atuação das sócias Dra. Jeane Santos e Dra. Yara Lemos em **Direito Previdenciário, Família, Cível e Consumidor**, com orientação clara do primeiro atendimento à solução do caso.
     - 2 Botões Retos (`rounded-[2px]`):
       - Primário (`bg-[#112238] text-[#F8F6F1] hover:bg-[#182E4B]`): `INICIAR ATENDIMENTO NO WHATSAPP →`
       - Secundário (`border border-[#112238]/30 text-[#112238] hover:border-[#C4A267]`): `CONHECER AS ÁREAS` (abre Página 3).
   - **Direita (6 cols — Composição Editorial em Díptico):**
     - Grid de 2 colunas lado a lado (`grid-cols-2 gap-4 items-end`):
       - **Moldura Esquerda:** `jeane-santos.jpg` (`aspect-[3/4] object-cover object-top`) em moldura `bg-[#FDFCFA] p-2 border border-[#C4A267]/45` + legenda discreta no rodapé da moldura: `Dra. Jeane Santos` / `OAB/PI 19.674`.
       - **Moldura Direita (leve desnível editorial `md:translate-y-4`):** `yara-lemos.jpg` (`aspect-[3/4] object-cover object-top`) em moldura idêntica `bg-[#FDFCFA] p-2 border border-[#C4A267]/45` + legenda discreta: `Dra. Yara Lemos` / `OAB/PI 24.235`.
3. **Faixa de Credibilidade Institucional (`#112238`):**
   - Grid 4 colunas separadas por linhas verticais (`divide-y md:divide-y-0 md:divide-x divide-[#F8F6F1]/12`):
     - `2 SÓCIAS` (`ATUAÇÃO INTEGRADA E DEDICADA`)
     - `4 ÁREAS` (`PREVIDENCIÁRIO, FAMÍLIA, CÍVEL E CONSUMIDOR`)
     - `CENTRO DE TERESINA` (`ED. JESUS THOMAZ TAJRA • RUA RUI BARBOSA, 146`)
     - `TODO O BRASIL` (`ATENDIMENTO DIGITAL COM A MESMA PROXIMIDADE`)
4. **Seção em Destaque: As Sócias (`#F8F6F1`):**
   - Cabeçalho centralizado: Linha fina `#C4A267` + Eyebrow `LIDERANÇA E PARCERIA` + H2 `"Quem conduz o seu caso na <span class='italic font-normal text-[#96753D]'>Santos & Lemos</span>"`.
   - Grid 2 colunas (`md:grid-cols-2 gap-8 max-w-5xl mx-auto`):
     - **Card 1 — Dra. Jeane Santos (`#FDFCFA border border-[#E6E1D6]`):** Foto `jeane-santos.jpg` em proporção limpa (`aspect-[4/5] max-h-[380px] object-cover object-top`), `OAB/PI 19.674`, mini-bio destacando atuação desde 2020 no TJPI e TRF1, pós-graduação em Criminal, Mediação e Arbitragem de Conflitos e foco em Previdenciário, Família, Cível e Consumidor.
     - **Card 2 — Dra. Yara Lemos (`#FDFCFA border border-[#E6E1D6]`):** Foto `yara-lemos.jpg` com a exata mesma proporção (`aspect-[4/5] max-h-[380px] object-cover object-top`), `OAB/PI 24.235`, mini-bio destacando atuação no TJPI, TJMA e TRF1 em parceria direta com a Dra. Jeane, com foco em atendimento humanizado, análise minuciosa e estratégia em Previdenciário, Família, Cível e Consumidor.
   - Botão centralizado abaixo: `CONHECER MAIS SOBRE O ESCRITÓRIO →` (abre Página 2).
5. **Grid das 4 Áreas de Atuação (`#112238`):**
   - Cabeçalho centralizado: Linha fina `#C4A267` + Eyebrow `ESPECIALIDADES JURÍDICAS` + H2 `"Como podemos proteger os <span class='italic font-normal text-[#C4A267]'>seus direitos</span>"`.
   - Grid 2x2 (`md:grid-cols-2 gap-6`):
     - **01 // Direito Previdenciário (INSS)** — Card em `#182E4B` com borda superior `2px solid #C4A267`: BPC/LOAS, auxílio-doença, aposentadorias, salário-maternidade e pensão por morte.
     - **02 // Direito de Família** — Card em `#182E4B` com borda `1px solid rgba(196,162,103,0.28)`: Divórcio, guarda compartilhada, pensão alimentícia, tutela/curatela e inventário.
     - **03 // Direito Cível** — Card em `#182E4B`: Contratos, indenizações, responsabilidade civil e defesa patrimonial.
     - **04 // Direito do Consumidor** — Card em `#182E4B`: Cobranças indevidas, negativação abusiva, bancos, planos de saúde e falhas de serviços.
   - Cada card traz tags práticas em `IBM Plex Mono text-[11px]` e link `VER DETALHES →` (Página 3).
6. **Bloco Localização & Atendimento Sem Fronteiras (`#F8F6F1`):**
   - Grid 2 colunas (`items-center gap-10`):
     - Esquerda: Destaque do endereço no coração jurídico de Teresina (`Rua Rui Barbosa, 146 — Edifício Jesus Thomaz Tajra, Centro`) + horário `Seg a Sex, 09h às 17h`.
     - Direita: Card `#112238` explicando o **Atendimento Online para Todo o Brasil** (envio seguro de documentos pelo WhatsApp, reuniões por vídeo e acompanhamento transparente).
7. **Triagem Rápida "Qual situação você precisa resolver?" (`#112238`):**
   - 6 botões retangulares (`bg-[#182E4B] border border-[#F8F6F1]/12 hover:border-[#C4A267]`):
     - *"Quero avaliar BPC/LOAS ou benefício negado no INSS"*
     - *"Preciso pedir Auxílio-Doença, Aposentadoria ou Salário-Maternidade"*
     - *"Preciso de orientação sobre Divórcio, Guarda ou Pensão Alimentícia"*
     - *"Preciso de ajuda com Tutela, Curatela ou Inventário"*
     - *"Tive problema com banco, cobrança indevida ou plano de saúde"*
     - *"Preciso de orientação em Contrato ou Ação Cível"*
   - Clicar leva à Página 5 já com o assunto pré-selecionado para o WhatsApp `(86) 99506-4259`.

---

### PÁGINA 2: `AS SÓCIAS` (Equipe, Parceria e Valores)
1. **Inner Hero (`#112238`):** Breadcrumb `INÍCIO / AS SÓCIAS` + H1 `"Duas visões unidas pelo mesmo <span class='italic font-normal text-[#C4A267]'>compromisso</span>"` + subtítulo sobre a parceria Santos & Lemos Advocacia em Teresina.
2. **Perfis Completos das Sócias (`#F8F6F1`):**
   - Dois blocos amplos alternando posição da foto (ou lado a lado em cards editoriais completos):
     - **Dra. Jeane Santos (`OAB/PI 19.674`):** Foto `jeane-santos.jpg`, atuação no TJPI e TRF1 desde 2020, pós-graduação em Criminal, Mediação e Arbitragem de Conflitos, participação na Comissão Eleitoral da Subseção de Simões (OAB-PI) e abordagem focada em escuta ativa e resolução estratégica.
     - **Dra. Yara Lemos (`OAB/PI 24.235`):** Foto `yara-lemos.jpg`, atuação no TJPI, TJMA e TRF1 em parceria direta com a Dra. Jeane, com foco em atendimento próximo, análise documental criteriosa e condução segura em demandas previdenciárias, familiares, cíveis e consumeristas.
3. **Os 3 Pilares da Santos & Lemos (`#112238`):**
   - 3 cards em `#182E4B` com borda superior `#C4A267`: **Acolhimento sem Juridiquês**, **Estratégia Personalizada** e **Transparência em Cada Etapa**.

---

### PÁGINA 3: `ÁREAS DE ATUAÇÃO` (Detalhamento Prático + FAQ)
1. **Inner Hero (`#112238`):** Breadcrumb `INÍCIO / ÁREAS DE ATUAÇÃO` + H1 `"Soluções jurídicas para cada fase da <span class='italic font-normal text-[#C4A267]'>sua vida</span>"`.
2. **4 Painéis Detalhados em Alternância Claro (`#FDFCFA`) / Escuro (`#112238`):**
   - Cada painel em 2 colunas: à esquerda, tradução clara dos problemas cotidianos que o escritório resolve + botão `FALAR SOBRE ESTA ÁREA →`; à direita, checklist de 5 a 6 demandas concretas:
     - **Previdenciário:** BPC/LOAS (idoso e deficiência), Auxílio-doença, Salário-maternidade, Aposentadoria por idade/tempo/invalidez, Pensão por morte e revisão/recurso de benefícios indeferidos.
     - **Família:** Divórcio consensual e litigioso, Guarda compartilhada e regulamentação de convivência, Pensão alimentícia, Tutela e Curatela, União estável e Inventário.
     - **Cível:** Contratos particulares, Indenizações por danos morais/materiais, Cobranças e execuções, Ações possessórias e Responsabilidade civil.
     - **Consumidor:** Negativação indevida, Fraudes e descontos bancários/consignados, Planos de saúde (negativas de cobertura), Problemas com energia/telefonia e Transporte aéreo.
3. **Perguntas Frequentes em Accordion (`#112238`):**
   - Acordeão interativo respondendo dúvidas reais:
     - *Moro fora de Teresina ou em outro estado. Posso ser atendido online?*
     - *Meu benefício do INSS foi negado. Ainda posso recorrer ou entrar na Justiça?*
     - *Quais documentos preciso levar para a primeira análise de BPC/LOAS ou auxílio-doença?*
     - *É possível resolver divórcio ou guarda de forma consensual e mais rápida?*
     - *Como agendar um atendimento presencial no Centro de Teresina?*

---

### PÁGINA 4: `COMO FUNCIONA` (Jornada do Cliente)
1. **Inner Hero (`#112238`):** Breadcrumb `INÍCIO / COMO FUNCIONA` + H1 `"Atendimento claro do primeiro contato à <span class='italic font-normal text-[#C4A267]'>solução</span>"`.
2. **Jornada em 4 Etapas (`#F8F6F1`):**
   - Grid 4 colunas com numeração `01 //` a `04 //` e fio superior `#C4A267`:
     - `01 // Primeiro Contato`: Você relata sua situação pelo WhatsApp ou agenda horário no escritório.
     - `02 // Análise Técnica`: As sócias avaliam documentos, prazos e a melhor via (administrativa, consensual ou judicial).
     - `03 // Estratégia & Protocolo`: Atuação fundamentada no INSS, cartório ou Judiciário com foco no seu direito.
     - `04 // Acompanhamento Próximo`: Atualizações em linguagem acessível sobre cada movimentação do processo.
3. **Presencial em Teresina ou Online no Brasil (`#112238`):**
   - Comparativo limpo em 2 colunas mostrando a conveniência das duas modalidades com o mesmo padrão de acolhimento.

---

### PÁGINA 5: `CONTATO` (WhatsApp Estruturado + Centro de Teresina)
1. **Inner Hero (`#112238`):** Breadcrumb `INÍCIO / CONTATO` + H1 `"Fale com a <span class='italic font-normal text-[#C4A267]'>Santos & Lemos</span>"`.
2. **Configurador de Atendimento + Ficha do Escritório (`#F8F6F1`):**
   - Grid 12 colunas (`lg:grid-cols-12 gap-12`):
   - **Esquerda (7 cols — Formulário Direto para WhatsApp):**
     - Seleção da Área (`Direito Previdenciário / INSS`, `Direito de Família`, `Direito Cível`, `Direito do Consumidor`, `Outro assunto`).
     - Modalidade (`Atendimento Presencial — Centro de Teresina` ou `Atendimento Online`).
     - Campos: `Seu Nome *`, `Cidade / Estado`, `Conte brevemente sua situação`.
     - Botão reto `#112238`: `ENVIAR MENSAGEM NO WHATSAPP →` (monta mensagem estruturada e abre `https://wa.me/5586995064259?text=...`).
   - **Direita (5 cols — Cards de Localização e Canais):**
     - Card Endereço: `Rua Rui Barbosa, 146, Edifício Jesus Thomaz Tajra — Centro (Sul), Teresina - PI, CEP 64000-090` + botão `ABRIR NO GOOGLE MAPS`.
     - Card WhatsApp: `(86) 99506-4259`.
     - Card Horário: `Segunda a Sexta, das 09h00 às 17h00`.
     - Card Redes & Registros: Instagram `@santoslemosadv` • Facebook `/santoselemosadvocacia` • `OAB/PI 19.674 | OAB/PI 24.235`.

---

## 7. Rodapé Global (`#0C1828` — Presente nas 5 Páginas)
- Grid 4 colunas (`border-t border-[#F8F6F1]/10`):
  1. **Identidade:** `<MonogramSL />` + `Santos & Lemos Advocacia`, breve resumo e registros `Dra. Jeane Santos (OAB/PI 19.674)` e `Dra. Yara Lemos (OAB/PI 24.235)`.
  2. **Navegação:** Links para as 5 páginas do portal.
  3. **Áreas de Atuação:** Previdenciário, Família, Cível e Consumidor.
  4. **Endereço & Contato:** `Rua Rui Barbosa, 146, Ed. Jesus Thomaz Tajra — Centro, Teresina - PI`, `(86) 99506-4259`, `Seg–Sex 09h–17h` e `@santoslemosadv`.
- Barra inferior de copyright + nota ética OAB (`Conteúdo de caráter exclusivamente informativo, em conformidade com o Provimento nº 205/2021 da OAB.`).