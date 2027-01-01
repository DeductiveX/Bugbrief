<?php

namespace App\Services;

class AiResponse
{
    public function __construct(
        public readonly array $result,
        public readonly string $provider,
        public readonly ?string $model,
        public readonly int $promptTokens,
        public readonly int $completionTokens,
        public readonly int $latencyMs,
        public readonly bool $mocked,
        public readonly bool $hasReportedUsage = true,
    ) {}
}
