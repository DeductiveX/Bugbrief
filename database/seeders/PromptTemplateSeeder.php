<?php

namespace Database\Seeders;

use App\Models\PromptTemplate;
use Illuminate\Database\Seeder;

class PromptTemplateSeeder extends Seeder
{
    public function run(): void
    {
        $templates = [
            ['name' => 'Diagnostico tecnico completo', 'description' => 'Relatorio com causa, impacto, arquivos provaveis e issue pronta.', 'stack' => null, 'is_default' => true, 'body' => 'Analise o erro com foco em causa raiz, impacto, reproducao, correcao e checklist.'],
            ['name' => 'Laravel production triage', 'description' => 'Foco em logs, providers, rotas, filas e configuracao.', 'stack' => 'Laravel', 'is_default' => false, 'body' => 'Priorize storage/logs, env, filas, cache de config e bindings de container.'],
            ['name' => 'Frontend regression', 'description' => 'Foco em estado, props, efeitos e eventos no navegador.', 'stack' => 'React', 'is_default' => false, 'body' => 'Analise renderizacao, estado compartilhado, hooks, chamadas async e console.'],
        ];

        foreach ($templates as $template) {
            PromptTemplate::updateOrCreate(['name' => $template['name']], $template);
        }
    }
}
