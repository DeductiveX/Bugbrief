<?php

// Valores em USD por 1.000 tokens. Ausência de preço não significa gratuidade.
return [
    'rates' => [
        'claude-3-5-sonnet' => [
            'input' => env('SONNET_35_INPUT_USD_PER_1K'),
            'output' => env('SONNET_35_OUTPUT_USD_PER_1K'),
        ],
        'claude-3-haiku' => [
            'input' => env('HAIKU_3_INPUT_USD_PER_1K'),
            'output' => env('HAIKU_3_OUTPUT_USD_PER_1K'),
        ],
        'claude-3-opus' => [
            'input' => env('OPUS_3_INPUT_USD_PER_1K'),
            'output' => env('OPUS_3_OUTPUT_USD_PER_1K'),
        ],
    ],
];
