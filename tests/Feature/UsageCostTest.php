<?php

namespace Tests\Feature;

use App\Models\AiUsageLog;
use App\Models\BugAnalysis;
use App\Services\AiResponse;
use App\Services\AnthropicClient;
use App\Services\UsageLogger;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class UsageCostTest extends TestCase
{
    use RefreshDatabase;

    private function mockAnalysis(): BugAnalysis
    {
        config(['services.anthropic.key' => null]);
        $this->post('/analyses', [
            'input' => 'Erro ao calcular o valor mensal',
            'stack' => 'PHP',
            'detail_level' => 'padrao',
        ])->assertRedirect();

        return BugAnalysis::latest('id')->firstOrFail();
    }

    public function test_rates_are_per_thousand_and_changes_only_affect_new_logs(): void
    {
        $analysis = $this->mockAnalysis();
        $this->assertDatabaseHas('ai_usage_logs', ['mocked' => true, 'estimated_cost_usd' => 0]);
        config(['services.anthropic.model' => 'claude-3-opus']);

        foreach (['claude-3-5-sonnet-latest', 'claude-3-haiku-20240307', 'claude-3-opus'] as $model) {
            $family = preg_replace('/-(latest|[0-9]{8})$/', '', $model);
            config(["ai.rates.$family" => ['input' => '0.002', 'output' => '0.005']]);
            app(UsageLogger::class)->success($analysis, new AiResponse([], 'anthropic', $model, 250, 10, 3, false));
            config(["ai.rates.$family.output" => 10]);
        }

        $this->get('/analyses')->assertInertia(fn ($page) => $page
            ->where('analyses.data.0.estimated_cost_usd', 0.00165));
        $this->get('/settings')->assertInertia(fn ($page) => $page
            ->where('settings.rates.output', 10));
    }

    public function test_month_is_half_open_and_flags_successes_with_unknown_cost(): void
    {
        $this->travelTo(now()->setDate(2026, 12, 1)->startOfDay());
        foreach ([-1, 0, 30, 31] as $days) {
            $log = AiUsageLog::make(['mocked' => false, 'estimated_cost_usd' => 0.003]);
            $log->created_at = now()->addDays($days);
            $log->save();
        }
        AiUsageLog::create(['mocked' => false]);
        AiUsageLog::create(['mocked' => false, 'status' => 'error']);
        $this->get('/')->assertInertia(fn ($page) => $page
            ->where('stats.monthCost', 0.006)
            ->where('stats.unpriced', 1));
    }

    public function test_reported_tokens_use_the_exact_rate_even_for_sub_cent_costs(): void
    {
        config([
            'services.anthropic.model' => 'claude-3-haiku-20240307',
            'ai.rates.claude-3-haiku' => ['input' => 1, 'output' => 1],
            'ai.rates.claude-3-haiku-20240307' => ['input' => '0.00025', 'output' => 0],
        ]);
        Http::fake(['*' => Http::response([
            'content' => [['text' => '{}']],
            'usage' => ['input_tokens' => 1, 'output_tokens' => 2],
        ])]);
        $response = app(AnthropicClient::class)->analyze('x', 'PHP', 'rapido', 'teste');
        app(UsageLogger::class)->success($this->mockAnalysis(), $response);
        $this->get('/')->assertInertia(fn ($page) => $page
            ->where('stats.monthCost', 0.00000025)
            ->where('stats.unpriced', 0));
    }

    public function test_missing_usage_or_unusable_rates_do_not_create_misleading_zero_costs(): void
    {
        $analysis = $this->mockAnalysis();
        config(['services.anthropic.model' => 'test', 'ai.rates.test' => ['input' => 1, 'output' => 1]]);
        Http::fake(['*' => Http::response(['content' => [['text' => '{}']]])]);
        $logger = app(UsageLogger::class);
        $logger->success($analysis, app(AnthropicClient::class)->analyze('x', 'PHP', 'rapido', 'teste'));
        foreach (['unknown', 'test'] as $model) {
            config(['ai.rates.test.input' => -1]);
            $logger->success($analysis, new AiResponse([], 'anthropic', $model, 1, 1, 1, false));
        }
        $this->get('/')->assertInertia(fn ($page) => $page
            ->where('stats.monthCost', null)
            ->where('stats.unpriced', 3));
        $this->assertSame(3, $analysis->usageLogs()->whereNull('estimated_cost_usd')->count());
        $this->get('/analyses')->assertInertia(fn ($page) => $page
            ->where('analyses.data.0.estimated_cost_usd', null));
    }
}
