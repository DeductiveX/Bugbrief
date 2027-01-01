<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use RuntimeException;

class AnthropicClient
{
    public function analyze(string $input, string $stack, string $detailLevel, string $prompt): AiResponse
    {
        $started = microtime(true);
        $model = config('services.anthropic.model', 'claude-3-5-sonnet-latest');

        $response = Http::withHeaders([
            'x-api-key' => config('services.anthropic.key'),
            'anthropic-version' => '2023-06-01',
        ])->timeout(45)->post('https://api.anthropic.com/v1/messages', [
            'model' => $model,
            'max_tokens' => (int) config('services.anthropic.max_tokens', 1400),
            'messages' => [
                ['role' => 'user', 'content' => $prompt],
            ],
        ]);

        if ($response->failed()) {
            throw new RuntimeException('Anthropic API retornou erro: '.$response->body());
        }

        $payload = $response->json();
        $text = $payload['content'][0]['text'] ?? '{}';
        $result = json_decode($text, true);

        if (! is_array($result)) {
            throw new RuntimeException('Resposta da Anthropic nao veio como JSON valido.');
        }

        return new AiResponse(
            $result,
            'anthropic',
            $model,
            (int) data_get($payload, 'usage.input_tokens', str_word_count($prompt)),
            (int) data_get($payload, 'usage.output_tokens', str_word_count($text)),
            (int) ((microtime(true) - $started) * 1000),
            false,
            is_int(data_get($payload, 'usage.input_tokens')) && is_int(data_get($payload, 'usage.output_tokens')),
        );
    }
}
