<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('bug_analyses', function (Blueprint $table): void {
            $table->id();
            $table->string('title');
            $table->longText('input');
            $table->string('stack')->default('Outro');
            $table->string('detail_level')->default('padrao');
            $table->string('severity')->default('media');
            $table->json('result');
            $table->longText('markdown_issue')->nullable();
            $table->string('provider')->default('mock');
            $table->string('model')->nullable();
            $table->unsignedInteger('tokens_input')->default(0);
            $table->unsignedInteger('tokens_output')->default(0);
            $table->timestamps();
        });

        Schema::create('ai_usage_logs', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('bug_analysis_id')->nullable()->constrained()->nullOnDelete();
            $table->string('provider')->default('mock');
            $table->string('model')->nullable();
            $table->unsignedInteger('prompt_tokens')->default(0);
            $table->unsignedInteger('completion_tokens')->default(0);
            $table->unsignedInteger('latency_ms')->default(0);
            $table->boolean('mocked')->default(true);
            $table->string('status')->default('ok');
            $table->text('error')->nullable();
            $table->timestamps();
        });

        Schema::create('prompt_templates', function (Blueprint $table): void {
            $table->id();
            $table->string('name');
            $table->string('description')->nullable();
            $table->string('stack')->nullable();
            $table->longText('body');
            $table->boolean('is_default')->default(false);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('prompt_templates');
        Schema::dropIfExists('ai_usage_logs');
        Schema::dropIfExists('bug_analyses');
    }
};
