<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class BugAnalysis extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'input',
        'stack',
        'detail_level',
        'severity',
        'result',
        'markdown_issue',
        'provider',
        'model',
        'tokens_input',
        'tokens_output',
    ];

    protected $casts = [
        'result' => 'array',
    ];

    public function usageLogs(): HasMany
    {
        return $this->hasMany(AiUsageLog::class);
    }
}
