<?php

namespace App\Services;

use App\Models\AiUsageLog;
use App\Models\BugAnalysis;
use Throwable;

class UsageLogger
{
    public function success(BugAnalysis $analysis, AiResponse $response): void
    {
        AiUsageLog::create([
            'bug_analysis_id' => $analysis->id,
            'provider' => $response->provider,
            'model' => $response->model,
            'prompt_tokens' => $response->promptTokens,
            'completion_tokens' => $response->completionTokens,
            'latency_ms' => $response->latencyMs,
            'mocked' => $response->mocked,
            'status' => 'ok',
            'estimated_cost_usd' => UsageCost::estimate($response),
        ]);
    }

    public function failure(Throwable $exception): void
    {
        AiUsageLog::create([
            'provider' => blank(config('services.anthropic.key')) ? 'mock' : 'anthropic',
            'model' => config('services.anthropic.model'),
            'mocked' => blank(config('services.anthropic.key')),
            'status' => 'error',
            'error' => $exception->getMessage(),
        ]);
    }
}
