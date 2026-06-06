<?php

namespace App\Services;

use App\Models\BugAnalysis;
use Throwable;

class BugAnalysisService
{
    public function __construct(
        private readonly PromptBuilder $promptBuilder,
        private readonly AnthropicClient $anthropicClient,
        private readonly MockAiProvider $mockAiProvider,
        private readonly UsageLogger $usageLogger,
    ) {}

    public function analyze(array $payload): BugAnalysis
    {
        $prompt = $this->promptBuilder->build($payload['input'], $payload['stack'], $payload['detail_level']);

        try {
            $response = blank(config('services.anthropic.key'))
                ? $this->mockAiProvider->analyze($payload['input'], $payload['stack'], $payload['detail_level'], $prompt)
                : $this->anthropicClient->analyze($payload['input'], $payload['stack'], $payload['detail_level'], $prompt);

            $analysis = BugAnalysis::create([
                'title' => $this->titleFrom($payload['input'], $response->result),
                'input' => $payload['input'],
                'stack' => $payload['stack'],
                'detail_level' => $payload['detail_level'],
                'severity' => $response->result['severity'] ?? 'media',
                'result' => $response->result,
                'markdown_issue' => $response->result['markdown_issue'] ?? null,
                'provider' => $response->provider,
                'model' => $response->model,
                'tokens_input' => $response->promptTokens,
                'tokens_output' => $response->completionTokens,
            ]);

            $this->usageLogger->success($analysis, $response);

            return $analysis;
        } catch (Throwable $exception) {
            $this->usageLogger->failure($exception);

            throw $exception;
        }
    }

    private function titleFrom(string $input, array $result): string
    {
        $summary = $result['summary'] ?? $input;
        $summary = preg_replace('/\s+/', ' ', trim($summary));

        return str($summary ?: 'Nova analise de bug')->limit(92)->toString();
    }
}
