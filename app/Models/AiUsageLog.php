<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class AiUsageLog extends Model
{
    use HasFactory;

    protected $fillable = [
        'bug_analysis_id',
        'provider',
        'model',
        'prompt_tokens',
        'completion_tokens',
        'latency_ms',
        'estimated_cost_usd',
        'mocked',
        'status',
        'error',
    ];

    protected $casts = [
        'mocked' => 'boolean',
    ];

    public function bugAnalysis(): BelongsTo
    {
        return $this->belongsTo(BugAnalysis::class);
    }
}
