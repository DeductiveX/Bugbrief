<?php

namespace App\Http\Controllers;

use App\Models\AiUsageLog;
use App\Models\BugAnalysis;
use App\Models\PromptTemplate;
use App\Services\BugAnalysisService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class BugAnalysisController extends Controller
{
    public function dashboard(): Response
    {
        return Inertia::render('Dashboard', [
            'stats' => [
                'analyses' => BugAnalysis::count(),
                'critical' => BugAnalysis::whereIn('severity', ['critica', 'alta'])->count(),
                'mocked' => AiUsageLog::where('mocked', true)->count(),
                'tokens' => AiUsageLog::sum('prompt_tokens') + AiUsageLog::sum('completion_tokens'),
            ],
            'recentAnalyses' => BugAnalysis::latest()->take(6)->get(),
            'usageLogs' => AiUsageLog::latest()->take(5)->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('NewAnalysis', [
            'templates' => PromptTemplate::latest()->take(6)->get(),
        ]);
    }

    public function store(Request $request, BugAnalysisService $service): RedirectResponse
    {
        $analysis = $service->analyze($request->validate([
            'input' => ['required', 'string', 'min:12'],
            'stack' => ['required', 'string', 'in:Laravel,PHP,React,JavaScript,Python,SQL,Outro'],
            'detail_level' => ['required', 'string', 'in:rapido,padrao,profundo'],
        ]));

        return to_route('analyses.show', $analysis)->with('success', 'Analise criada com sucesso.');
    }

    public function index(): Response
    {
        return Inertia::render('Analyses/Index', [
            'analyses' => BugAnalysis::latest()->paginate(12)->through(fn (BugAnalysis $analysis) => [
                'id' => $analysis->id,
                'title' => $analysis->title,
                'stack' => $analysis->stack,
                'severity' => $analysis->severity,
                'provider' => $analysis->provider,
                'created_at' => $analysis->created_at?->toIso8601String(),
            ]),
        ]);
    }

    public function show(BugAnalysis $analysis): Response
    {
        return Inertia::render('Analyses/Show', [
            'analysis' => $analysis->load('usageLogs'),
        ]);
    }

    public function templates(): Response
    {
        return Inertia::render('Templates', [
            'templates' => PromptTemplate::latest()->get(),
        ]);
    }

    public function settings(): Response
    {
        return Inertia::render('Settings', [
            'settings' => [
                'provider' => blank(config('services.anthropic.key')) ? 'MockAiProvider' : 'Anthropic',
                'model' => config('services.anthropic.model'),
                'max_tokens' => config('services.anthropic.max_tokens'),
                'has_key' => filled(config('services.anthropic.key')),
            ],
            'logs' => AiUsageLog::latest()->take(20)->get(),
        ]);
    }
}
