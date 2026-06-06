<?php

namespace Tests\Feature;

use App\Models\BugAnalysis;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    use RefreshDatabase;

    public function test_the_application_returns_a_successful_response(): void
    {
        $response = $this->get('/');

        $response->assertStatus(200);
    }

    public function test_it_creates_a_mock_bug_analysis_without_anthropic_key(): void
    {
        config(['services.anthropic.key' => null]);

        $response = $this->post('/analyses', [
            'input' => 'RuntimeException: production checkout failed because payment token is null',
            'stack' => 'Laravel',
            'detail_level' => 'padrao',
        ]);

        $analysis = BugAnalysis::first();

        $response->assertRedirect('/analyses/'.$analysis->id);
        $this->assertSame('mock', $analysis->provider);
        $this->assertNotEmpty($analysis->markdown_issue);
    }
}
