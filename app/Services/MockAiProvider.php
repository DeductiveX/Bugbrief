<?php

namespace App\Services;

use Illuminate\Support\Str;

class MockAiProvider
{
    public function analyze(string $input, string $stack, string $detailLevel, string $prompt): AiResponse
    {
        $severity = Str::contains(Str::lower($input), ['production', 'database', 'payment', 'auth', 'fatal'])
            ? 'alta'
            : 'media';

        $title = Str::limit(preg_replace('/\s+/', ' ', trim($input)) ?: 'Bug sem titulo', 86);
        $files = match ($stack) {
            'Laravel' => ['routes/web.php', 'app/Http/Controllers/*Controller.php', 'storage/logs/laravel.log'],
            'PHP' => ['src/*.php', 'composer.json', 'error_log'],
            'React' => ['resources/js/Pages/*.tsx', 'resources/js/Components/*.tsx', 'vite.config.ts'],
            'JavaScript' => ['src/**/*.js', 'package.json', 'browser console'],
            'Python' => ['app/*.py', 'requirements.txt', 'traceback output'],
            'SQL' => ['database/migrations/*.php', 'queries/*.sql', 'database indexes'],
            default => ['arquivo relacionado ao fluxo', 'logs da aplicacao', 'configuracao do ambiente'],
        };

        $markdown = <<<MD
## BugBrief AI: {$title}

### Resumo
Falha analisada em modo mock para a stack **{$stack}**. O erro sugere uma inconsistência entre entrada, fluxo esperado e tratamento de exceção.

### Causa provável
Validação incompleta, dependência ausente ou estado inesperado não tratado antes da execução principal.

### Impacto
- Pode bloquear o fluxo afetado.
- Pode gerar logs ruidosos e retrabalho no suporte.
- Pode mascarar uma falha de configuração em ambiente real.

### Arquivos prováveis
- {$files[0]}
- {$files[1]}
- {$files[2]}

### Passos para reproduzir
1. Abrir o fluxo que dispara o erro.
2. Usar uma entrada semelhante ao stack trace informado.
3. Confirmar o comportamento no log e no navegador/terminal.

### Sugestão de correção
Adicionar validação defensiva, cobrir o caso nulo/inesperado e registrar contexto mínimo antes da chamada crítica.

### Checklist
- [ ] Reproduzir localmente.
- [ ] Criar teste automatizado cobrindo o caso.
- [ ] Validar correção em ambiente com dados reais.
- [ ] Revisar logs após deploy.
MD;

        return new AiResponse([
            'summary' => "Falha em {$stack} detectada a partir do relato enviado.",
            'likely_cause' => 'O fluxo parece não tratar corretamente um estado inesperado, dependência ausente ou payload incompleto.',
            'impact' => 'Pode interromper a jornada do usuário e aumentar o tempo de diagnóstico do time.',
            'probable_files' => $files,
            'reproduction_steps' => [
                'Executar o fluxo informado com uma entrada equivalente.',
                'Observar o log/console no ponto de falha.',
                'Comparar ambiente, dependências e variáveis de configuração.',
            ],
            'fix_suggestion' => 'Isolar a chamada que falha, validar entradas antes dela e adicionar teste de regressão para o cenário.',
            'test_checklist' => [
                'Teste unitário para payload inválido ou estado nulo.',
                'Teste de integração do fluxo principal.',
                'Verificação manual do log após a correção.',
            ],
            'severity' => $severity,
            'markdown_issue' => $markdown,
        ], 'mock', 'mock-bugbrief-local', str_word_count($prompt), str_word_count($markdown), 80, true);
    }
}
