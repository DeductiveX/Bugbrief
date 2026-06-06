<?php

namespace App\Services;

class PromptBuilder
{
    public function build(string $input, string $stack, string $detailLevel): string
    {
        return <<<PROMPT
Voce e o BugBrief AI, uma ferramenta para transformar erros, stack traces e descricoes de bugs em relatorios tecnicos acionaveis.

Stack: {$stack}
Nivel de detalhe: {$detailLevel}

Responda exclusivamente em JSON valido com as chaves:
summary, likely_cause, impact, probable_files, reproduction_steps, fix_suggestion, test_checklist, severity, markdown_issue.

Regras:
- severity deve ser baixa, media, alta ou critica.
- probable_files, reproduction_steps e test_checklist devem ser arrays.
- markdown_issue deve vir pronto para colar no GitHub/Jira.
- Seja pratico, tecnico e direto.

Entrada do usuario:
{$input}
PROMPT;
    }
}
