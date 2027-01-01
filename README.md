# BugBrief AI

> Portugues primeiro. English version below.

BugBrief AI e uma ferramenta open-source que transforma erros, stack traces e descricoes de bugs em relatorios tecnicos claros. Ela gera causa provavel, impacto, arquivos suspeitos, passos de reproducao, sugestao de correcao, checklist de testes e uma issue pronta em Markdown para GitHub ou Jira.

O projeto foi pensado para portfolio, demonstracoes tecnicas e uso real em times pequenos. Sem `ANTHROPIC_API_KEY`, ele roda em modo mock automaticamente, entao qualquer pessoa consegue testar o fluxo completo sem pagar API.

## Features

- Interface dark premium inspirada em Linear, Vercel, Raycast e GitHub Copilot.
- Dashboard com metricas, historico recente e logs de uso da IA.
- Criacao de analise com stack e nivel de detalhe.
- Stacks suportadas: Laravel, PHP, React, JavaScript, Python, SQL e Outro.
- Provider Anthropic real quando existe chave de API.
- `MockAiProvider` funcional quando a chave Anthropic nao existe.
- Historico persistente de analises.
- Tela de detalhe com tabs de diagnostico.
- Botao para copiar issue Markdown.
- Templates de prompt.
- Settings com provider, modelo e logs recentes.
- SQLite por padrao e `docker-compose.yml` opcional com PostgreSQL.
- CI do GitHub Actions com typecheck, build e testes.

## Screenshots

Os placeholders estao em `docs/screenshots`.

- `docs/screenshots/dashboard.png`
- `docs/screenshots/new-analysis.png`
- `docs/screenshots/analysis-detail.png`

## Stack

- PHP 8.2+ com PHP 8.3 recomendado
- Laravel 12
- Inertia.js
- React
- TypeScript
- TailwindCSS 4
- SQLite ou PostgreSQL
- Anthropic Messages API

## Como Rodar Localmente

```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
npm install
npm run dev
php artisan serve
```

Acesse `http://127.0.0.1:8000`.

No Windows com XAMPP, use o PHP do XAMPP se `php` nao estiver no PATH:

```bash
C:\xampp10\php\php.exe artisan migrate --seed
C:\xampp10\php\php.exe artisan serve
```

## Modo Mock

Se `ANTHROPIC_API_KEY` estiver vazio, o sistema usa `MockAiProvider` automaticamente. Isso permite testar:

1. Criar uma nova analise.
2. Colar um erro, stack trace ou relato de bug.
3. Escolher stack e nivel de detalhe.
4. Gerar relatorio tecnico.
5. Copiar a issue Markdown.
6. Consultar historico, templates e logs.

## Anthropic API

Configure no `.env`:

```env
ANTHROPIC_API_KEY=sk-ant-...
ANTHROPIC_MODEL=claude-3-5-sonnet-latest
ANTHROPIC_MAX_TOKENS=1400
```

Depois limpe a config:

```bash
php artisan config:clear
```

### Custo estimado por análise

Rode `php artisan migrate`. Defina os dois preços do modelo no `.env`, em USD por **1.000 tokens**. Exemplo fictício para testar a conta:

```env
SONNET_35_INPUT_USD_PER_1K=0.002
SONNET_35_OUTPUT_USD_PER_1K=0.005
```

Com 250 tokens de entrada e 10 de saída, a estimativa seria US$ 0,00055. Para Haiku 3 ou Opus 3, substitua `SONNET_35` por `HAIKU_3` ou `OPUS_3`. Cadastre outros modelos em `config/ai.php`. A chave exata tem prioridade sobre a família sem o sufixo de data ou `-latest`. Atualize o cache de configuração e confira os preços em Configurações.

O painel soma os valores conhecidos das análises bem-sucedidas no mês do servidor. Um aviso indica registros sem preço ou consumo informado, inclusive os anteriores à migração. O modo mock custa zero. Alterar os preços não recalcula o histórico. A estimativa considera apenas entrada e saída e pode diferir da fatura.

## Docker Opcional

```bash
docker compose up -d
docker compose exec app composer install
docker compose exec app php artisan key:generate
docker compose exec app php artisan migrate --seed
```

O compose sobe app e PostgreSQL. Para desenvolvimento frontend com hot reload, rode `npm run dev` na maquina host.

## Scripts Uteis

```bash
php artisan test
npm run typecheck
npm run build
vendor/bin/pint --test
```

## Estrutura Principal

- `app/Models/BugAnalysis.php`
- `app/Models/AiUsageLog.php`
- `app/Models/PromptTemplate.php`
- `app/Services/AnthropicClient.php`
- `app/Services/BugAnalysisService.php`
- `app/Services/MockAiProvider.php`
- `app/Services/PromptBuilder.php`
- `app/Services/UsageLogger.php`
- `resources/js/Pages`

## Roadmap

- Login opcional com Laravel Breeze/Fortify.
- Exportacao PDF/Markdown.
- Webhook para criar issue automaticamente no GitHub.
- Suporte a Jira API.
- Comparacao entre analises semelhantes.
- Tags e busca full-text.
- Custos estimados por provider/modelo.
- Melhor tratamento de resposta invalida da IA com fallback estruturado.

## Licenca

MIT. Veja `LICENSE`.

---

# BugBrief AI

BugBrief AI is an open-source tool that turns errors, stack traces, and bug descriptions into clear technical reports. It generates likely cause, impact, suspected files, reproduction steps, suggested fix, testing checklist, and a ready-to-paste Markdown issue for GitHub or Jira.

The project is designed for portfolios, technical demos, and real usage by small teams. If `ANTHROPIC_API_KEY` is missing, it automatically runs in mock mode, so anyone can test the full workflow without paying for an API.

## Features

- Premium dark UI inspired by Linear, Vercel, Raycast, and GitHub Copilot.
- Dashboard with metrics, recent history, and AI usage logs.
- New analysis form with stack and detail level.
- Supported stacks: Laravel, PHP, React, JavaScript, Python, SQL, and Other.
- Real Anthropic provider when an API key is configured.
- Functional `MockAiProvider` when the Anthropic key is missing.
- Persistent analysis history.
- Detail screen with diagnostic tabs.
- Copy Markdown issue button.
- Prompt templates.
- Settings screen with provider, model, and recent logs.
- SQLite by default and optional PostgreSQL through `docker-compose.yml`.
- GitHub Actions CI with typecheck, build, and tests.

## Screenshots

Placeholders live in `docs/screenshots`.

- `docs/screenshots/dashboard.png`
- `docs/screenshots/new-analysis.png`
- `docs/screenshots/analysis-detail.png`

## Stack

- PHP 8.2+ with PHP 8.3 recommended
- Laravel 12
- Inertia.js
- React
- TypeScript
- TailwindCSS 4
- SQLite or PostgreSQL
- Anthropic Messages API

## Local Setup

```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
npm install
npm run dev
php artisan serve
```

Open `http://127.0.0.1:8000`.

On Windows with XAMPP, use the XAMPP PHP binary if `php` is not in your PATH:

```bash
C:\xampp10\php\php.exe artisan migrate --seed
C:\xampp10\php\php.exe artisan serve
```

## Mock Mode

When `ANTHROPIC_API_KEY` is empty, the app automatically uses `MockAiProvider`. You can still test:

1. Create a new analysis.
2. Paste an error, stack trace, or bug report.
3. Select stack and detail level.
4. Generate a technical report.
5. Copy the Markdown issue.
6. Browse history, templates, and logs.

## Anthropic API

Configure your `.env`:

```env
ANTHROPIC_API_KEY=sk-ant-...
ANTHROPIC_MODEL=claude-3-5-sonnet-latest
ANTHROPIC_MAX_TOKENS=1400
```

Then clear config:

```bash
php artisan config:clear
```

### Estimated analysis costs

Run `php artisan migrate`, set both USD rates per 1,000 tokens for the model in [the pricing configuration](config/ai.php) and refresh the config cache. Verify the rates in Settings. Only new successful calls with reported usage are priced. The dashboard flags missing estimates separately from the current month's known subtotal. Mock runs cost zero.

## Optional Docker

```bash
docker compose up -d
docker compose exec app composer install
docker compose exec app php artisan key:generate
docker compose exec app php artisan migrate --seed
```

The compose file starts the app and PostgreSQL. For frontend hot reload, run `npm run dev` on the host machine.

## Useful Scripts

```bash
php artisan test
npm run typecheck
npm run build
vendor/bin/pint --test
```

## License

MIT. See `LICENSE`.
