export type Severity = 'baixa' | 'media' | 'alta' | 'critica';

export type BugResult = {
    summary: string;
    likely_cause: string;
    impact: string;
    probable_files: string[];
    reproduction_steps: string[];
    fix_suggestion: string;
    test_checklist: string[];
    severity: Severity;
    markdown_issue: string;
};

export type BugAnalysis = {
    id: number;
    title: string;
    input: string;
    stack: string;
    detail_level: string;
    severity: Severity;
    result: BugResult;
    markdown_issue: string;
    provider: string;
    model: string;
    tokens_input: number;
    tokens_output: number;
    created_at: string;
    usage_logs?: UsageLog[];
};

export type UsageLog = {
    id: number;
    provider: string;
    model: string | null;
    prompt_tokens: number;
    completion_tokens: number;
    latency_ms: number;
    mocked: boolean;
    status: string;
    error?: string;
    created_at: string;
};

export type Template = {
    id: number;
    name: string;
    description: string;
    stack: string | null;
    body: string;
    is_default: boolean;
};
