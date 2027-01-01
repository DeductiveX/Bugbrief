<?php

namespace App\Services;

class UsageCost
{
    public static function rates(?string $model): ?array
    {
        $rates = config('ai.rates');
        $family = preg_replace('/-(latest|[0-9]{8})$/', '', $model ?? '');
        $pair = $rates[$model] ?? $rates[$family] ?? null;
        foreach (['input', 'output'] as $side) {
            $value = $pair[$side] ?? null;
            if (! is_numeric($value) || $value < 0 || ! is_finite((float) $value)) {
                return null;
            }
        }

        return ['input' => (float) $pair['input'], 'output' => (float) $pair['output']];
    }

    public static function estimate(AiResponse $response): ?float
    {
        if ($response->mocked) {
            return 0;
        }
        if ($response->provider !== 'anthropic' || ! $response->hasReportedUsage) {
            return null;
        }

        $rates = self::rates($response->model);
        if (! $rates) {
            return null;
        }

        $usd = ($response->promptTokens * $rates['input'] + $response->completionTokens * $rates['output']) / 1000;

        return $usd < 1_000_000_000 ? round($usd, 9) : null;
    }
}
