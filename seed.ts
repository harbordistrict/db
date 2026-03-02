import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

function slugify(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

// ── Model Definitions ───────────────────────────────────────────────────────
// Each model is unique — carries its own inputs, outputs, params, and tags.

const models: Array<{
  name: string;
  provider: string;
  mode: string;
  description: string;
  longDescription?: string;
  tags: string[];
  costPerRun: number;
  creditsPerMin?: number;
  year?: number;
  version?: string;
  licenseType?: string;
  websiteUrl?: string;
  paperUrl?: string;
  huggingfaceUrl?: string;
  runtimeConfig?: { maxRuntimeSecs?: number; gpuMemoryGb?: number };
  examples?: Array<{ title: string; inputs: Record<string, unknown>; params?: Record<string, unknown> }>;
  inputs: any[];
  params: any[];
  outputs: any[];
}> = [
  // ── Text Generation (LLMs) ──────────────────────────────────────────────────
  {
    name: 'Llama 3 70B',
    provider: 'Meta',
    mode: 'batch',
    description: "Meta's largest open-source LLM — strong general-purpose reasoning and instruction following.",
    longDescription: "Llama 3 70B is Meta's flagship open-source large language model with 70 billion parameters. It excels at complex reasoning, creative writing, coding, and multilingual tasks. Trained on over 15 trillion tokens of publicly available data with advanced RLHF techniques.",
    tags: ['llm', 'text-generation', 'open-source', 'reasoning'],
    costPerRun: 5.0,
    creditsPerMin: 2.5,
    year: 2024,
    version: '3.0',
    licenseType: 'Llama 3',
    websiteUrl: 'https://llama.meta.com/',
    huggingfaceUrl: 'https://huggingface.co/meta-llama/Meta-Llama-3-70B-Instruct',
    runtimeConfig: { maxRuntimeSecs: 120, gpuMemoryGb: 40 },
    examples: [
      { title: 'Creative writing', inputs: { prompt: 'Write a short story about a robot learning to paint.' } },
      { title: 'Code review', inputs: { prompt: 'Review this Python function for bugs and suggest improvements.', system: 'You are a senior software engineer.' } },
    ],
    inputs: [
      { key: 'prompt', label: 'Prompt', type: 'textarea', required: true, placeholder: 'Enter your prompt…', maxLength: 8000 },
      { key: 'system', label: 'System Message', type: 'textarea', placeholder: 'Optional system instructions…', maxLength: 2000 },
    ],
    params: [
      { key: 'temperature', label: 'Temperature', type: 'slider', default: 0.7, min: 0, max: 2, step: 0.05, group: 'Generation' },
      { key: 'max_tokens', label: 'Max Tokens', type: 'integer', default: 1024, min: 1, max: 8192, group: 'Generation' },
      { key: 'top_p', label: 'Top P', type: 'slider', default: 0.9, min: 0, max: 1, step: 0.05, group: 'Advanced' },
      { key: 'repetition_penalty', label: 'Repetition Penalty', type: 'slider', default: 1.0, min: 1, max: 2, step: 0.05, group: 'Advanced' },
    ],
    outputs: [
      { key: 'text', label: 'Response', type: 'markdown' },
    ],
  },
  {
    name: 'Llama 3 8B',
    provider: 'Meta',
    mode: 'interactive',
    description: 'Lightweight Llama 3 variant optimized for speed with solid reasoning capabilities.',
    tags: ['llm', 'text-generation', 'open-source', 'fast'],
    costPerRun: 1.5,
    creditsPerMin: 0.8,
    year: 2024,
    version: '3.0',
    licenseType: 'Llama 3',
    huggingfaceUrl: 'https://huggingface.co/meta-llama/Meta-Llama-3-8B-Instruct',
    runtimeConfig: { maxRuntimeSecs: 60, gpuMemoryGb: 8 },
    inputs: [
      { key: 'prompt', label: 'Prompt', type: 'textarea', required: true, placeholder: 'Enter your prompt…', maxLength: 8000 },
      { key: 'system', label: 'System Message', type: 'textarea', placeholder: 'Optional system instructions…', maxLength: 2000 },
    ],
    params: [
      { key: 'temperature', label: 'Temperature', type: 'slider', default: 0.7, min: 0, max: 2, step: 0.05, group: 'Generation' },
      { key: 'max_tokens', label: 'Max Tokens', type: 'integer', default: 1024, min: 1, max: 8192, group: 'Generation' },
      { key: 'top_p', label: 'Top P', type: 'slider', default: 0.9, min: 0, max: 1, step: 0.05, group: 'Advanced' },
    ],
    outputs: [
      { key: 'text', label: 'Response', type: 'markdown' },
    ],
  },
  {
    name: 'Mistral 7B',
    provider: 'Mistral AI',
    mode: 'interactive',
    description: 'Compact and efficient 7B parameter model with strong performance for its size.',
    tags: ['llm', 'text-generation', 'open-source', 'fast'],
    costPerRun: 1.0,
    creditsPerMin: 0.5,
    year: 2023,
    version: '0.3',
    licenseType: 'Apache 2.0',
    websiteUrl: 'https://mistral.ai/',
    huggingfaceUrl: 'https://huggingface.co/mistralai/Mistral-7B-Instruct-v0.3',
    runtimeConfig: { maxRuntimeSecs: 60, gpuMemoryGb: 8 },
    inputs: [
      { key: 'prompt', label: 'Prompt', type: 'textarea', required: true, placeholder: 'Enter your prompt…', maxLength: 8000 },
      { key: 'system', label: 'System Message', type: 'textarea', placeholder: 'Optional system instructions…', maxLength: 2000 },
    ],
    params: [
      { key: 'temperature', label: 'Temperature', type: 'slider', default: 0.7, min: 0, max: 2, step: 0.05, group: 'Generation' },
      { key: 'max_tokens', label: 'Max Tokens', type: 'integer', default: 1024, min: 1, max: 8192, group: 'Generation' },
      { key: 'top_p', label: 'Top P', type: 'slider', default: 0.9, min: 0, max: 1, step: 0.05, group: 'Advanced' },
    ],
    outputs: [
      { key: 'text', label: 'Response', type: 'markdown' },
    ],
  },
  {
    name: 'Mixtral 8x7B',
    provider: 'Mistral AI',
    mode: 'batch',
    description: 'Mixture-of-experts model combining 8 expert networks for high-quality text generation.',
    tags: ['llm', 'text-generation', 'open-source', 'moe'],
    costPerRun: 4.0,
    creditsPerMin: 2.0,
    year: 2024,
    licenseType: 'Apache 2.0',
    websiteUrl: 'https://mistral.ai/',
    huggingfaceUrl: 'https://huggingface.co/mistralai/Mixtral-8x7B-Instruct-v0.1',
    runtimeConfig: { maxRuntimeSecs: 120, gpuMemoryGb: 24 },
    inputs: [
      { key: 'prompt', label: 'Prompt', type: 'textarea', required: true, placeholder: 'Enter your prompt…', maxLength: 8000 },
      { key: 'system', label: 'System Message', type: 'textarea', placeholder: 'Optional system instructions…', maxLength: 2000 },
    ],
    params: [
      { key: 'temperature', label: 'Temperature', type: 'slider', default: 0.7, min: 0, max: 2, step: 0.05, group: 'Generation' },
      { key: 'max_tokens', label: 'Max Tokens', type: 'integer', default: 2048, min: 1, max: 32768, group: 'Generation' },
      { key: 'top_p', label: 'Top P', type: 'slider', default: 0.9, min: 0, max: 1, step: 0.05, group: 'Advanced' },
      { key: 'repetition_penalty', label: 'Repetition Penalty', type: 'slider', default: 1.0, min: 1, max: 2, step: 0.05, group: 'Advanced' },
    ],
    outputs: [
      { key: 'text', label: 'Response', type: 'markdown' },
    ],
  },
  {
    name: 'Mistral Large',
    provider: 'Mistral AI',
    mode: 'batch',
    description: "Mistral's flagship model with top-tier reasoning, multilingual, and code capabilities.",
    tags: ['llm', 'text-generation', 'reasoning', 'multilingual'],
    costPerRun: 8.0,
    creditsPerMin: 4.0,
    year: 2024,
    licenseType: 'Proprietary',
    websiteUrl: 'https://mistral.ai/',
    runtimeConfig: { maxRuntimeSecs: 180, gpuMemoryGb: 48 },
    inputs: [
      { key: 'prompt', label: 'Prompt', type: 'textarea', required: true, placeholder: 'Enter your prompt…', maxLength: 16000 },
      { key: 'system', label: 'System Message', type: 'textarea', placeholder: 'Optional system instructions…', maxLength: 4000 },
    ],
    params: [
      { key: 'temperature', label: 'Temperature', type: 'slider', default: 0.7, min: 0, max: 2, step: 0.05, group: 'Generation' },
      { key: 'max_tokens', label: 'Max Tokens', type: 'integer', default: 2048, min: 1, max: 32768, group: 'Generation' },
      { key: 'top_p', label: 'Top P', type: 'slider', default: 0.9, min: 0, max: 1, step: 0.05, group: 'Advanced' },
    ],
    outputs: [
      { key: 'text', label: 'Response', type: 'markdown' },
    ],
  },
  {
    name: 'CodeLlama 34B',
    provider: 'Meta',
    mode: 'batch',
    description: 'Specialized code generation model fine-tuned for programming tasks.',
    tags: ['llm', 'code', 'open-source', 'programming'],
    costPerRun: 4.0,
    creditsPerMin: 2.0,
    year: 2023,
    licenseType: 'Llama 2',
    huggingfaceUrl: 'https://huggingface.co/codellama/CodeLlama-34b-Instruct-hf',
    runtimeConfig: { maxRuntimeSecs: 120, gpuMemoryGb: 20 },
    examples: [
      { title: 'Python function', inputs: { prompt: 'Write a Python function to merge two sorted lists.' } },
    ],
    inputs: [
      { key: 'prompt', label: 'Prompt', type: 'textarea', required: true, placeholder: 'Describe what code to generate…', maxLength: 8000 },
      { key: 'system', label: 'System Message', type: 'textarea', placeholder: 'Optional system instructions…', maxLength: 2000 },
    ],
    params: [
      { key: 'temperature', label: 'Temperature', type: 'slider', default: 0.2, min: 0, max: 2, step: 0.05, group: 'Generation' },
      { key: 'max_tokens', label: 'Max Tokens', type: 'integer', default: 2048, min: 1, max: 16384, group: 'Generation' },
      { key: 'top_p', label: 'Top P', type: 'slider', default: 0.95, min: 0, max: 1, step: 0.05, group: 'Advanced' },
    ],
    outputs: [
      { key: 'text', label: 'Code', type: 'code' },
    ],
  },
  {
    name: 'CodeLlama 7B',
    provider: 'Meta',
    mode: 'interactive',
    description: 'Lightweight code-focused model ideal for autocomplete and simple generation tasks.',
    tags: ['llm', 'code', 'open-source', 'fast'],
    costPerRun: 1.0,
    creditsPerMin: 0.5,
    year: 2023,
    licenseType: 'Llama 2',
    huggingfaceUrl: 'https://huggingface.co/codellama/CodeLlama-7b-Instruct-hf',
    runtimeConfig: { maxRuntimeSecs: 60, gpuMemoryGb: 8 },
    inputs: [
      { key: 'prompt', label: 'Prompt', type: 'textarea', required: true, placeholder: 'Describe what code to generate…', maxLength: 8000 },
      { key: 'system', label: 'System Message', type: 'textarea', placeholder: 'Optional system instructions…', maxLength: 2000 },
    ],
    params: [
      { key: 'temperature', label: 'Temperature', type: 'slider', default: 0.2, min: 0, max: 2, step: 0.05, group: 'Generation' },
      { key: 'max_tokens', label: 'Max Tokens', type: 'integer', default: 2048, min: 1, max: 16384, group: 'Generation' },
      { key: 'top_p', label: 'Top P', type: 'slider', default: 0.95, min: 0, max: 1, step: 0.05, group: 'Advanced' },
    ],
    outputs: [
      { key: 'text', label: 'Code', type: 'code' },
    ],
  },
  {
    name: 'Gemma 2 27B',
    provider: 'Google',
    mode: 'batch',
    description: "Google's open model built from Gemini research, strong at reasoning and summarization.",
    tags: ['llm', 'text-generation', 'open-source', 'reasoning'],
    costPerRun: 4.5,
    creditsPerMin: 2.2,
    year: 2024,
    licenseType: 'Gemma',
    websiteUrl: 'https://ai.google.dev/gemma',
    huggingfaceUrl: 'https://huggingface.co/google/gemma-2-27b-it',
    runtimeConfig: { maxRuntimeSecs: 120, gpuMemoryGb: 20 },
    inputs: [
      { key: 'prompt', label: 'Prompt', type: 'textarea', required: true, placeholder: 'Enter your prompt…', maxLength: 8000 },
    ],
    params: [
      { key: 'temperature', label: 'Temperature', type: 'slider', default: 0.7, min: 0, max: 2, step: 0.05, group: 'Generation' },
      { key: 'max_tokens', label: 'Max Tokens', type: 'integer', default: 1024, min: 1, max: 8192, group: 'Generation' },
      { key: 'top_p', label: 'Top P', type: 'slider', default: 0.9, min: 0, max: 1, step: 0.05, group: 'Advanced' },
      { key: 'top_k', label: 'Top K', type: 'integer', default: 50, min: 1, max: 100, group: 'Advanced' },
    ],
    outputs: [
      { key: 'text', label: 'Response', type: 'markdown' },
    ],
  },
  {
    name: 'Gemma 2 9B',
    provider: 'Google',
    mode: 'interactive',
    description: 'Efficient mid-size model from Google with excellent instruction following.',
    tags: ['llm', 'text-generation', 'open-source', 'fast'],
    costPerRun: 2.0,
    creditsPerMin: 1.0,
    year: 2024,
    licenseType: 'Gemma',
    huggingfaceUrl: 'https://huggingface.co/google/gemma-2-9b-it',
    runtimeConfig: { maxRuntimeSecs: 60, gpuMemoryGb: 10 },
    inputs: [
      { key: 'prompt', label: 'Prompt', type: 'textarea', required: true, placeholder: 'Enter your prompt…', maxLength: 8000 },
    ],
    params: [
      { key: 'temperature', label: 'Temperature', type: 'slider', default: 0.7, min: 0, max: 2, step: 0.05, group: 'Generation' },
      { key: 'max_tokens', label: 'Max Tokens', type: 'integer', default: 1024, min: 1, max: 8192, group: 'Generation' },
      { key: 'top_p', label: 'Top P', type: 'slider', default: 0.9, min: 0, max: 1, step: 0.05, group: 'Advanced' },
    ],
    outputs: [
      { key: 'text', label: 'Response', type: 'markdown' },
    ],
  },
  {
    name: 'Phi-3 Medium',
    provider: 'Microsoft',
    mode: 'batch',
    description: "Microsoft's compact model trained on high-quality data, punches above its weight class.",
    tags: ['llm', 'text-generation', 'open-source', 'efficient'],
    costPerRun: 2.5,
    creditsPerMin: 1.2,
    year: 2024,
    licenseType: 'MIT',
    huggingfaceUrl: 'https://huggingface.co/microsoft/Phi-3-medium-128k-instruct',
    runtimeConfig: { maxRuntimeSecs: 90, gpuMemoryGb: 14 },
    inputs: [
      { key: 'prompt', label: 'Prompt', type: 'textarea', required: true, placeholder: 'Enter your prompt…', maxLength: 8000 },
      { key: 'system', label: 'System Message', type: 'textarea', placeholder: 'Optional system instructions…', maxLength: 2000 },
    ],
    params: [
      { key: 'temperature', label: 'Temperature', type: 'slider', default: 0.7, min: 0, max: 2, step: 0.05, group: 'Generation' },
      { key: 'max_tokens', label: 'Max Tokens', type: 'integer', default: 1024, min: 1, max: 4096, group: 'Generation' },
      { key: 'top_p', label: 'Top P', type: 'slider', default: 0.9, min: 0, max: 1, step: 0.05, group: 'Advanced' },
    ],
    outputs: [
      { key: 'text', label: 'Response', type: 'markdown' },
    ],
  },
  {
    name: 'Phi-3 Mini',
    provider: 'Microsoft',
    mode: 'interactive',
    description: 'Ultra-small 3.8B model suitable for edge deployment and low-latency applications.',
    tags: ['llm', 'text-generation', 'open-source', 'fast', 'edge'],
    costPerRun: 0.5,
    creditsPerMin: 0.3,
    year: 2024,
    licenseType: 'MIT',
    huggingfaceUrl: 'https://huggingface.co/microsoft/Phi-3-mini-4k-instruct',
    runtimeConfig: { maxRuntimeSecs: 30, gpuMemoryGb: 4 },
    inputs: [
      { key: 'prompt', label: 'Prompt', type: 'textarea', required: true, placeholder: 'Enter your prompt…', maxLength: 4000 },
    ],
    params: [
      { key: 'temperature', label: 'Temperature', type: 'slider', default: 0.7, min: 0, max: 2, step: 0.05, group: 'Generation' },
      { key: 'max_tokens', label: 'Max Tokens', type: 'integer', default: 512, min: 1, max: 4096, group: 'Generation' },
    ],
    outputs: [
      { key: 'text', label: 'Response', type: 'markdown' },
    ],
  },
  {
    name: 'Qwen 2 72B',
    provider: 'Alibaba',
    mode: 'batch',
    description: "Alibaba's large multilingual model with strong math and coding performance.",
    tags: ['llm', 'text-generation', 'open-source', 'multilingual', 'math'],
    costPerRun: 6.0,
    creditsPerMin: 3.0,
    year: 2024,
    licenseType: 'Apache 2.0',
    huggingfaceUrl: 'https://huggingface.co/Qwen/Qwen2-72B-Instruct',
    runtimeConfig: { maxRuntimeSecs: 150, gpuMemoryGb: 40 },
    inputs: [
      { key: 'prompt', label: 'Prompt', type: 'textarea', required: true, placeholder: 'Enter your prompt…', maxLength: 8000 },
      { key: 'system', label: 'System Message', type: 'textarea', placeholder: 'Optional system instructions…', maxLength: 2000 },
    ],
    params: [
      { key: 'temperature', label: 'Temperature', type: 'slider', default: 0.7, min: 0, max: 2, step: 0.05, group: 'Generation' },
      { key: 'max_tokens', label: 'Max Tokens', type: 'integer', default: 2048, min: 1, max: 32768, group: 'Generation' },
      { key: 'top_p', label: 'Top P', type: 'slider', default: 0.9, min: 0, max: 1, step: 0.05, group: 'Advanced' },
      { key: 'repetition_penalty', label: 'Repetition Penalty', type: 'slider', default: 1.0, min: 1, max: 2, step: 0.05, group: 'Advanced' },
    ],
    outputs: [
      { key: 'text', label: 'Response', type: 'markdown' },
    ],
  },
  {
    name: 'Falcon 40B',
    provider: 'TII',
    mode: 'batch',
    description: 'Open-source LLM from the Technology Innovation Institute trained on high-quality web data.',
    tags: ['llm', 'text-generation', 'open-source'],
    costPerRun: 4.5,
    creditsPerMin: 2.2,
    year: 2023,
    licenseType: 'Apache 2.0',
    huggingfaceUrl: 'https://huggingface.co/tiiuae/falcon-40b-instruct',
    runtimeConfig: { maxRuntimeSecs: 120, gpuMemoryGb: 24 },
    inputs: [
      { key: 'prompt', label: 'Prompt', type: 'textarea', required: true, placeholder: 'Enter your prompt…', maxLength: 4000 },
    ],
    params: [
      { key: 'temperature', label: 'Temperature', type: 'slider', default: 0.7, min: 0, max: 2, step: 0.05, group: 'Generation' },
      { key: 'max_tokens', label: 'Max Tokens', type: 'integer', default: 1024, min: 1, max: 4096, group: 'Generation' },
      { key: 'top_p', label: 'Top P', type: 'slider', default: 0.9, min: 0, max: 1, step: 0.05, group: 'Advanced' },
    ],
    outputs: [
      { key: 'text', label: 'Response', type: 'markdown' },
    ],
  },
  {
    name: 'Yi 34B',
    provider: '01.AI',
    mode: 'batch',
    description: 'Bilingual English-Chinese model with strong long-context understanding up to 200K tokens.',
    tags: ['llm', 'text-generation', 'open-source', 'multilingual', 'long-context'],
    costPerRun: 3.5,
    creditsPerMin: 1.8,
    year: 2023,
    licenseType: 'Apache 2.0',
    huggingfaceUrl: 'https://huggingface.co/01-ai/Yi-34B-Chat',
    runtimeConfig: { maxRuntimeSecs: 120, gpuMemoryGb: 20 },
    inputs: [
      { key: 'prompt', label: 'Prompt', type: 'textarea', required: true, placeholder: 'Enter your prompt…', maxLength: 8000 },
      { key: 'system', label: 'System Message', type: 'textarea', placeholder: 'Optional system instructions…', maxLength: 2000 },
    ],
    params: [
      { key: 'temperature', label: 'Temperature', type: 'slider', default: 0.7, min: 0, max: 2, step: 0.05, group: 'Generation' },
      { key: 'max_tokens', label: 'Max Tokens', type: 'integer', default: 2048, min: 1, max: 16384, group: 'Generation' },
      { key: 'top_p', label: 'Top P', type: 'slider', default: 0.9, min: 0, max: 1, step: 0.05, group: 'Advanced' },
    ],
    outputs: [
      { key: 'text', label: 'Response', type: 'markdown' },
    ],
  },
  {
    name: 'DeepSeek Coder V2',
    provider: 'DeepSeek',
    mode: 'interactive',
    description: 'Code-specialized model supporting 300+ programming languages with fill-in-the-middle capability.',
    tags: ['llm', 'code', 'open-source', 'programming', 'fim'],
    costPerRun: 3.0,
    creditsPerMin: 1.5,
    year: 2024,
    licenseType: 'MIT',
    websiteUrl: 'https://www.deepseek.com/',
    huggingfaceUrl: 'https://huggingface.co/deepseek-ai/DeepSeek-Coder-V2-Instruct',
    runtimeConfig: { maxRuntimeSecs: 90, gpuMemoryGb: 16 },
    examples: [
      { title: 'Fill in the middle', inputs: { prompt: 'def fibonacci(n):\n    # <FILL>\n    return result' } },
    ],
    inputs: [
      { key: 'prompt', label: 'Prompt', type: 'textarea', required: true, placeholder: 'Describe what code to generate…', maxLength: 8000 },
      { key: 'system', label: 'System Message', type: 'textarea', placeholder: 'Optional system instructions…', maxLength: 2000 },
    ],
    params: [
      { key: 'temperature', label: 'Temperature', type: 'slider', default: 0.2, min: 0, max: 2, step: 0.05, group: 'Generation' },
      { key: 'max_tokens', label: 'Max Tokens', type: 'integer', default: 2048, min: 1, max: 16384, group: 'Generation' },
      { key: 'top_p', label: 'Top P', type: 'slider', default: 0.95, min: 0, max: 1, step: 0.05, group: 'Advanced' },
    ],
    outputs: [
      { key: 'text', label: 'Code', type: 'code' },
    ],
  },
  {
    name: 'StarCoder2 15B',
    provider: 'BigCode',
    mode: 'interactive',
    description: 'Open-source code model trained on The Stack v2 covering 600+ programming languages.',
    tags: ['llm', 'code', 'open-source', 'programming'],
    costPerRun: 2.5,
    creditsPerMin: 1.2,
    year: 2024,
    licenseType: 'BigCode OpenRAIL-M',
    huggingfaceUrl: 'https://huggingface.co/bigcode/starcoder2-15b',
    runtimeConfig: { maxRuntimeSecs: 90, gpuMemoryGb: 12 },
    inputs: [
      { key: 'prompt', label: 'Prompt', type: 'textarea', required: true, placeholder: 'Describe what code to generate…', maxLength: 8000 },
    ],
    params: [
      { key: 'temperature', label: 'Temperature', type: 'slider', default: 0.2, min: 0, max: 2, step: 0.05, group: 'Generation' },
      { key: 'max_tokens', label: 'Max Tokens', type: 'integer', default: 2048, min: 1, max: 8192, group: 'Generation' },
      { key: 'top_p', label: 'Top P', type: 'slider', default: 0.95, min: 0, max: 1, step: 0.05, group: 'Advanced' },
    ],
    outputs: [
      { key: 'text', label: 'Code', type: 'code' },
    ],
  },

  // ── Image Generation ────────────────────────────────────────────────────────
  {
    name: 'Stable Diffusion XL',
    provider: 'Stability AI',
    mode: 'batch',
    description: 'High-quality image generation from text prompts with fine-grained control.',
    tags: ['image-generation', 'diffusion', 'open-source'],
    costPerRun: 3.0,
    year: 2023,
    licenseType: 'CreativeML Open RAIL++-M',
    websiteUrl: 'https://stability.ai/',
    huggingfaceUrl: 'https://huggingface.co/stabilityai/stable-diffusion-xl-base-1.0',
    runtimeConfig: { maxRuntimeSecs: 120, gpuMemoryGb: 8 },
    examples: [
      { title: 'Landscape', inputs: { prompt: 'A serene mountain lake at sunset, photorealistic, 8K' } },
    ],
    inputs: [
      { key: 'prompt', label: 'Prompt', type: 'textarea', required: true, placeholder: 'Describe the image…', maxLength: 2000 },
      { key: 'negative_prompt', label: 'Negative Prompt', type: 'textarea', placeholder: 'What to exclude…', maxLength: 1000 },
    ],
    params: [
      { key: 'width', label: 'Width', type: 'select', default: 1024, options: [{ label: '512', value: 512 }, { label: '768', value: 768 }, { label: '1024', value: 1024 }, { label: '1280', value: 1280 }], group: 'Dimensions' },
      { key: 'height', label: 'Height', type: 'select', default: 1024, options: [{ label: '512', value: 512 }, { label: '768', value: 768 }, { label: '1024', value: 1024 }, { label: '1280', value: 1280 }], group: 'Dimensions' },
      { key: 'steps', label: 'Steps', type: 'integer', default: 30, min: 1, max: 100, group: 'Generation' },
      { key: 'cfg_scale', label: 'CFG Scale', type: 'slider', default: 7.0, min: 1, max: 20, step: 0.5, group: 'Generation' },
      { key: 'seed', label: 'Seed', type: 'integer', default: -1, min: -1, max: 2147483647, group: 'Advanced', description: '-1 for random' },
    ],
    outputs: [
      { key: 'image', label: 'Generated Image', type: 'image_url' },
    ],
  },
  {
    name: 'Stable Diffusion 3',
    provider: 'Stability AI',
    mode: 'batch',
    description: 'Next-gen diffusion model with improved text rendering, anatomy, and prompt adherence.',
    tags: ['image-generation', 'diffusion', 'open-source'],
    costPerRun: 4.0,
    year: 2024,
    licenseType: 'Stability Community',
    websiteUrl: 'https://stability.ai/',
    huggingfaceUrl: 'https://huggingface.co/stabilityai/stable-diffusion-3-medium',
    runtimeConfig: { maxRuntimeSecs: 120, gpuMemoryGb: 10 },
    inputs: [
      { key: 'prompt', label: 'Prompt', type: 'textarea', required: true, placeholder: 'Describe the image…', maxLength: 2000 },
      { key: 'negative_prompt', label: 'Negative Prompt', type: 'textarea', placeholder: 'What to exclude…', maxLength: 1000 },
    ],
    params: [
      { key: 'width', label: 'Width', type: 'select', default: 1024, options: [{ label: '512', value: 512 }, { label: '768', value: 768 }, { label: '1024', value: 1024 }], group: 'Dimensions' },
      { key: 'height', label: 'Height', type: 'select', default: 1024, options: [{ label: '512', value: 512 }, { label: '768', value: 768 }, { label: '1024', value: 1024 }], group: 'Dimensions' },
      { key: 'steps', label: 'Steps', type: 'integer', default: 28, min: 1, max: 100, group: 'Generation' },
      { key: 'cfg_scale', label: 'CFG Scale', type: 'slider', default: 7.0, min: 1, max: 20, step: 0.5, group: 'Generation' },
      { key: 'seed', label: 'Seed', type: 'integer', default: -1, min: -1, max: 2147483647, group: 'Advanced', description: '-1 for random' },
    ],
    outputs: [
      { key: 'image', label: 'Generated Image', type: 'image_url' },
    ],
  },
  {
    name: 'FLUX.1 Pro',
    provider: 'Black Forest Labs',
    mode: 'batch',
    description: 'State-of-the-art image generation with exceptional photorealism and prompt accuracy.',
    tags: ['image-generation', 'diffusion', 'photorealism'],
    costPerRun: 5.0,
    year: 2024,
    licenseType: 'Proprietary',
    websiteUrl: 'https://blackforestlabs.ai/',
    runtimeConfig: { maxRuntimeSecs: 90, gpuMemoryGb: 12 },
    inputs: [
      { key: 'prompt', label: 'Prompt', type: 'textarea', required: true, placeholder: 'Describe the image…', maxLength: 2000 },
      { key: 'negative_prompt', label: 'Negative Prompt', type: 'textarea', placeholder: 'What to exclude…', maxLength: 1000 },
    ],
    params: [
      { key: 'width', label: 'Width', type: 'select', default: 1024, options: [{ label: '768', value: 768 }, { label: '1024', value: 1024 }, { label: '1280', value: 1280 }], group: 'Dimensions' },
      { key: 'height', label: 'Height', type: 'select', default: 1024, options: [{ label: '768', value: 768 }, { label: '1024', value: 1024 }, { label: '1280', value: 1280 }], group: 'Dimensions' },
      { key: 'steps', label: 'Steps', type: 'integer', default: 25, min: 1, max: 50, group: 'Generation' },
      { key: 'guidance', label: 'Guidance', type: 'slider', default: 3.5, min: 1, max: 10, step: 0.5, group: 'Generation' },
      { key: 'seed', label: 'Seed', type: 'integer', default: -1, min: -1, max: 2147483647, group: 'Advanced', description: '-1 for random' },
    ],
    outputs: [
      { key: 'image', label: 'Generated Image', type: 'image_url' },
    ],
  },
  {
    name: 'FLUX.1 Schnell',
    provider: 'Black Forest Labs',
    mode: 'batch',
    description: 'Fast variant of FLUX optimized for speed — generates images in 1-4 steps.',
    tags: ['image-generation', 'diffusion', 'fast'],
    costPerRun: 1.5,
    year: 2024,
    licenseType: 'Apache 2.0',
    websiteUrl: 'https://blackforestlabs.ai/',
    huggingfaceUrl: 'https://huggingface.co/black-forest-labs/FLUX.1-schnell',
    runtimeConfig: { maxRuntimeSecs: 30, gpuMemoryGb: 10 },
    inputs: [
      { key: 'prompt', label: 'Prompt', type: 'textarea', required: true, placeholder: 'Describe the image…', maxLength: 2000 },
    ],
    params: [
      { key: 'width', label: 'Width', type: 'select', default: 1024, options: [{ label: '768', value: 768 }, { label: '1024', value: 1024 }, { label: '1280', value: 1280 }], group: 'Dimensions' },
      { key: 'height', label: 'Height', type: 'select', default: 1024, options: [{ label: '768', value: 768 }, { label: '1024', value: 1024 }, { label: '1280', value: 1280 }], group: 'Dimensions' },
      { key: 'steps', label: 'Steps', type: 'integer', default: 4, min: 1, max: 8, group: 'Generation' },
      { key: 'seed', label: 'Seed', type: 'integer', default: -1, min: -1, max: 2147483647, group: 'Advanced', description: '-1 for random' },
    ],
    outputs: [
      { key: 'image', label: 'Generated Image', type: 'image_url' },
    ],
  },
  {
    name: 'Kandinsky 3',
    provider: 'Sber',
    mode: 'batch',
    description: 'Russian-developed image generator with strong artistic style variety and multilingual prompts.',
    tags: ['image-generation', 'diffusion', 'open-source', 'multilingual'],
    costPerRun: 2.0,
    year: 2023,
    licenseType: 'Apache 2.0',
    huggingfaceUrl: 'https://huggingface.co/ai-forever/Kandinsky-3',
    runtimeConfig: { maxRuntimeSecs: 90, gpuMemoryGb: 8 },
    inputs: [
      { key: 'prompt', label: 'Prompt', type: 'textarea', required: true, placeholder: 'Describe the image…', maxLength: 2000 },
      { key: 'negative_prompt', label: 'Negative Prompt', type: 'textarea', placeholder: 'What to exclude…', maxLength: 1000 },
    ],
    params: [
      { key: 'width', label: 'Width', type: 'select', default: 1024, options: [{ label: '512', value: 512 }, { label: '768', value: 768 }, { label: '1024', value: 1024 }], group: 'Dimensions' },
      { key: 'height', label: 'Height', type: 'select', default: 1024, options: [{ label: '512', value: 512 }, { label: '768', value: 768 }, { label: '1024', value: 1024 }], group: 'Dimensions' },
      { key: 'steps', label: 'Steps', type: 'integer', default: 50, min: 10, max: 100, group: 'Generation' },
      { key: 'seed', label: 'Seed', type: 'integer', default: -1, min: -1, max: 2147483647, group: 'Advanced', description: '-1 for random' },
    ],
    outputs: [
      { key: 'image', label: 'Generated Image', type: 'image_url' },
    ],
  },
  {
    name: 'PixArt-Sigma',
    provider: 'PixArt',
    mode: 'batch',
    description: 'Efficient transformer-based image generation supporting resolutions up to 4K.',
    tags: ['image-generation', 'transformer', 'high-res'],
    costPerRun: 2.5,
    year: 2024,
    licenseType: 'OpenRAIL++',
    huggingfaceUrl: 'https://huggingface.co/PixArt-alpha/PixArt-Sigma-XL-2-1024-MS',
    runtimeConfig: { maxRuntimeSecs: 120, gpuMemoryGb: 10 },
    inputs: [
      { key: 'prompt', label: 'Prompt', type: 'textarea', required: true, placeholder: 'Describe the image…', maxLength: 2000 },
      { key: 'negative_prompt', label: 'Negative Prompt', type: 'textarea', placeholder: 'What to exclude…', maxLength: 1000 },
    ],
    params: [
      { key: 'width', label: 'Width', type: 'select', default: 1024, options: [{ label: '512', value: 512 }, { label: '1024', value: 1024 }, { label: '2048', value: 2048 }, { label: '4096', value: 4096 }], group: 'Dimensions' },
      { key: 'height', label: 'Height', type: 'select', default: 1024, options: [{ label: '512', value: 512 }, { label: '1024', value: 1024 }, { label: '2048', value: 2048 }, { label: '4096', value: 4096 }], group: 'Dimensions' },
      { key: 'steps', label: 'Steps', type: 'integer', default: 20, min: 1, max: 50, group: 'Generation' },
      { key: 'cfg_scale', label: 'CFG Scale', type: 'slider', default: 4.5, min: 1, max: 15, step: 0.5, group: 'Generation' },
    ],
    outputs: [
      { key: 'image', label: 'Generated Image', type: 'image_url' },
    ],
  },
  {
    name: 'Playground v2.5',
    provider: 'Playground AI',
    mode: 'batch',
    description: 'Aesthetic-focused image model that excels at color, contrast, and artistic composition.',
    tags: ['image-generation', 'diffusion', 'aesthetic'],
    costPerRun: 2.0,
    year: 2024,
    licenseType: 'Playground v2.5 Community',
    huggingfaceUrl: 'https://huggingface.co/playgroundai/playground-v2.5-1024px-aesthetic',
    runtimeConfig: { maxRuntimeSecs: 90, gpuMemoryGb: 8 },
    inputs: [
      { key: 'prompt', label: 'Prompt', type: 'textarea', required: true, placeholder: 'Describe the image…', maxLength: 2000 },
      { key: 'negative_prompt', label: 'Negative Prompt', type: 'textarea', placeholder: 'What to exclude…', maxLength: 1000 },
    ],
    params: [
      { key: 'width', label: 'Width', type: 'select', default: 1024, options: [{ label: '512', value: 512 }, { label: '768', value: 768 }, { label: '1024', value: 1024 }], group: 'Dimensions' },
      { key: 'height', label: 'Height', type: 'select', default: 1024, options: [{ label: '512', value: 512 }, { label: '768', value: 768 }, { label: '1024', value: 1024 }], group: 'Dimensions' },
      { key: 'steps', label: 'Steps', type: 'integer', default: 50, min: 10, max: 100, group: 'Generation' },
      { key: 'cfg_scale', label: 'CFG Scale', type: 'slider', default: 3.0, min: 1, max: 15, step: 0.5, group: 'Generation' },
      { key: 'seed', label: 'Seed', type: 'integer', default: -1, min: -1, max: 2147483647, group: 'Advanced', description: '-1 for random' },
    ],
    outputs: [
      { key: 'image', label: 'Generated Image', type: 'image_url' },
    ],
  },

  // ── Audio / Speech ──────────────────────────────────────────────────────────
  {
    name: 'Whisper Large V3',
    provider: 'OpenAI',
    mode: 'batch',
    description: 'State-of-the-art speech recognition supporting 99 languages with timestamp output.',
    tags: ['speech-to-text', 'transcription', 'open-source', 'multilingual'],
    costPerRun: 2.0,
    year: 2023,
    licenseType: 'MIT',
    huggingfaceUrl: 'https://huggingface.co/openai/whisper-large-v3',
    runtimeConfig: { maxRuntimeSecs: 300, gpuMemoryGb: 4 },
    inputs: [
      { key: 'audio', label: 'Audio File', type: 'audio', required: true, accept: 'audio/*' },
    ],
    params: [
      { key: 'language', label: 'Language', type: 'select', default: 'auto', options: [{ label: 'Auto-detect', value: 'auto' }, { label: 'English', value: 'en' }, { label: 'Spanish', value: 'es' }, { label: 'French', value: 'fr' }, { label: 'German', value: 'de' }, { label: 'Chinese', value: 'zh' }, { label: 'Japanese', value: 'ja' }, { label: 'Portuguese', value: 'pt' }], group: 'General' },
      { key: 'timestamps', label: 'Include Timestamps', type: 'boolean', default: false, group: 'General' },
      { key: 'task', label: 'Task', type: 'select', default: 'transcribe', options: [{ label: 'Transcribe', value: 'transcribe' }, { label: 'Translate to English', value: 'translate' }], group: 'General' },
    ],
    outputs: [
      { key: 'text', label: 'Transcription', type: 'text' },
    ],
  },
  {
    name: 'Whisper Medium',
    provider: 'OpenAI',
    mode: 'batch',
    description: 'Mid-size Whisper variant balancing transcription accuracy and processing speed.',
    tags: ['speech-to-text', 'transcription', 'open-source', 'fast'],
    costPerRun: 1.0,
    year: 2022,
    licenseType: 'MIT',
    huggingfaceUrl: 'https://huggingface.co/openai/whisper-medium',
    runtimeConfig: { maxRuntimeSecs: 180, gpuMemoryGb: 2 },
    inputs: [
      { key: 'audio', label: 'Audio File', type: 'audio', required: true, accept: 'audio/*' },
    ],
    params: [
      { key: 'language', label: 'Language', type: 'select', default: 'auto', options: [{ label: 'Auto-detect', value: 'auto' }, { label: 'English', value: 'en' }, { label: 'Spanish', value: 'es' }, { label: 'French', value: 'fr' }, { label: 'German', value: 'de' }], group: 'General' },
      { key: 'timestamps', label: 'Include Timestamps', type: 'boolean', default: false, group: 'General' },
    ],
    outputs: [
      { key: 'text', label: 'Transcription', type: 'text' },
    ],
  },
  {
    name: 'Bark',
    provider: 'Suno',
    mode: 'batch',
    description: 'Text-to-speech model capable of generating realistic speech, music, and sound effects.',
    tags: ['text-to-speech', 'tts', 'open-source', 'voice'],
    costPerRun: 2.5,
    year: 2023,
    licenseType: 'MIT',
    huggingfaceUrl: 'https://huggingface.co/suno/bark',
    runtimeConfig: { maxRuntimeSecs: 120, gpuMemoryGb: 6 },
    examples: [
      { title: 'Speech with emotion', inputs: { text: '[laughs] Oh that is just wonderful! Let me tell you more about it.' } },
    ],
    inputs: [
      { key: 'text', label: 'Text', type: 'textarea', required: true, placeholder: 'Enter text to synthesize…', maxLength: 5000 },
    ],
    params: [
      { key: 'speed', label: 'Speed', type: 'slider', default: 1.0, min: 0.5, max: 2.0, step: 0.1, group: 'General' },
      { key: 'speaker', label: 'Speaker Preset', type: 'select', default: 'v2/en_speaker_6', options: [{ label: 'Speaker 1', value: 'v2/en_speaker_1' }, { label: 'Speaker 6', value: 'v2/en_speaker_6' }, { label: 'Speaker 9', value: 'v2/en_speaker_9' }], group: 'General' },
    ],
    outputs: [
      { key: 'audio', label: 'Audio', type: 'audio_url' },
    ],
  },
  {
    name: 'MusicGen Large',
    provider: 'Meta',
    mode: 'batch',
    description: 'Generates high-quality music from text descriptions — supports melody conditioning.',
    tags: ['music', 'audio-generation', 'open-source'],
    costPerRun: 3.5,
    year: 2023,
    licenseType: 'MIT',
    huggingfaceUrl: 'https://huggingface.co/facebook/musicgen-large',
    runtimeConfig: { maxRuntimeSecs: 180, gpuMemoryGb: 8 },
    examples: [
      { title: 'Lo-fi beat', inputs: { prompt: 'Lo-fi hip hop beat with soft piano, vinyl crackle, and gentle rain sounds' } },
    ],
    inputs: [
      { key: 'prompt', label: 'Description', type: 'textarea', required: true, placeholder: 'Describe the music…', maxLength: 1000 },
    ],
    params: [
      { key: 'duration', label: 'Duration (sec)', type: 'integer', default: 10, min: 1, max: 30, group: 'General' },
      { key: 'temperature', label: 'Temperature', type: 'slider', default: 1.0, min: 0, max: 2, step: 0.1, group: 'Advanced' },
      { key: 'top_k', label: 'Top K', type: 'integer', default: 250, min: 1, max: 500, group: 'Advanced' },
    ],
    outputs: [
      { key: 'audio', label: 'Generated Music', type: 'audio_url' },
    ],
  },
  {
    name: 'XTTS v2',
    provider: 'Coqui',
    mode: 'interactive',
    description: 'Multilingual voice cloning and text-to-speech with just a 6-second reference clip.',
    tags: ['text-to-speech', 'tts', 'open-source', 'voice-cloning'],
    costPerRun: 2.0,
    creditsPerMin: 1.0,
    year: 2023,
    licenseType: 'MPL 2.0',
    runtimeConfig: { maxRuntimeSecs: 60, gpuMemoryGb: 4 },
    inputs: [
      { key: 'text', label: 'Text', type: 'textarea', required: true, placeholder: 'Enter text to synthesize…', maxLength: 5000 },
      { key: 'reference_audio', label: 'Reference Voice (optional)', type: 'audio', accept: 'audio/*', description: 'Upload a 6+ second clip to clone the voice' },
    ],
    params: [
      { key: 'speed', label: 'Speed', type: 'slider', default: 1.0, min: 0.5, max: 2.0, step: 0.1, group: 'General' },
      { key: 'language', label: 'Language', type: 'select', default: 'en', options: [{ label: 'English', value: 'en' }, { label: 'Spanish', value: 'es' }, { label: 'French', value: 'fr' }, { label: 'German', value: 'de' }, { label: 'Portuguese', value: 'pt' }], group: 'General' },
    ],
    outputs: [
      { key: 'audio', label: 'Audio', type: 'audio_url' },
    ],
  },
  {
    name: 'Seamless M4T v2',
    provider: 'Meta',
    mode: 'batch',
    description: 'Multimodal translation model — speech-to-text and text-to-speech across 100 languages.',
    tags: ['speech-to-text', 'translation', 'open-source', 'multilingual'],
    costPerRun: 3.0,
    year: 2023,
    licenseType: 'CC-BY-NC 4.0',
    huggingfaceUrl: 'https://huggingface.co/facebook/seamless-m4t-v2-large',
    runtimeConfig: { maxRuntimeSecs: 180, gpuMemoryGb: 6 },
    inputs: [
      { key: 'audio', label: 'Audio File', type: 'audio', required: true, accept: 'audio/*' },
      { key: 'target_language', label: 'Target Language', type: 'select', required: true, options: [{ label: 'English', value: 'eng' }, { label: 'Spanish', value: 'spa' }, { label: 'French', value: 'fra' }, { label: 'German', value: 'deu' }, { label: 'Chinese', value: 'cmn' }, { label: 'Japanese', value: 'jpn' }] },
    ],
    params: [
      { key: 'task', label: 'Task', type: 'select', default: 'asr', options: [{ label: 'Speech Recognition', value: 'asr' }, { label: 'Speech Translation', value: 's2tt' }], group: 'General' },
    ],
    outputs: [
      { key: 'text', label: 'Transcription', type: 'text' },
    ],
  },

  // ── Video Generation ────────────────────────────────────────────────────────
  {
    name: 'Stable Video Diffusion',
    provider: 'Stability AI',
    mode: 'batch',
    description: 'Generates short video clips from a single image with controllable motion and frame rate.',
    tags: ['video-generation', 'diffusion', 'open-source'],
    costPerRun: 8.0,
    year: 2023,
    licenseType: 'Stability Community',
    websiteUrl: 'https://stability.ai/',
    huggingfaceUrl: 'https://huggingface.co/stabilityai/stable-video-diffusion-img2vid-xt',
    runtimeConfig: { maxRuntimeSecs: 300, gpuMemoryGb: 16 },
    inputs: [
      { key: 'image', label: 'Source Image', type: 'image', required: true, accept: 'image/*' },
    ],
    params: [
      { key: 'duration', label: 'Duration (sec)', type: 'integer', default: 4, min: 1, max: 10, group: 'General' },
      { key: 'fps', label: 'FPS', type: 'select', default: 8, options: [{ label: '8', value: 8 }, { label: '16', value: 16 }, { label: '24', value: 24 }], group: 'General' },
      { key: 'motion', label: 'Motion Strength', type: 'slider', default: 0.5, min: 0, max: 1, step: 0.1, group: 'General' },
    ],
    outputs: [
      { key: 'video', label: 'Generated Video', type: 'video_url' },
    ],
  },
  {
    name: 'AnimateDiff',
    provider: 'ByteDance',
    mode: 'batch',
    description: 'Turns text prompts into animated sequences using a motion module on top of diffusion.',
    tags: ['video-generation', 'animation', 'open-source'],
    costPerRun: 6.0,
    year: 2023,
    licenseType: 'Apache 2.0',
    huggingfaceUrl: 'https://huggingface.co/guoyww/animatediff-motion-adapter-v1-5-3',
    runtimeConfig: { maxRuntimeSecs: 300, gpuMemoryGb: 12 },
    inputs: [
      { key: 'prompt', label: 'Prompt', type: 'textarea', required: true, placeholder: 'Describe the video…', maxLength: 2000 },
      { key: 'negative_prompt', label: 'Negative Prompt', type: 'textarea', placeholder: 'What to exclude…', maxLength: 1000 },
    ],
    params: [
      { key: 'duration', label: 'Duration (sec)', type: 'integer', default: 4, min: 1, max: 10, group: 'General' },
      { key: 'fps', label: 'FPS', type: 'select', default: 8, options: [{ label: '8', value: 8 }, { label: '16', value: 16 }, { label: '24', value: 24 }], group: 'General' },
      { key: 'steps', label: 'Steps', type: 'integer', default: 25, min: 10, max: 50, group: 'Advanced' },
    ],
    outputs: [
      { key: 'video', label: 'Generated Video', type: 'video_url' },
    ],
  },
  {
    name: 'CogVideoX',
    provider: 'THUDM',
    mode: 'batch',
    description: 'Open-source video generation model with coherent motion and multi-second clip output.',
    tags: ['video-generation', 'open-source'],
    costPerRun: 7.0,
    year: 2024,
    licenseType: 'Apache 2.0',
    huggingfaceUrl: 'https://huggingface.co/THUDM/CogVideoX-5b',
    runtimeConfig: { maxRuntimeSecs: 600, gpuMemoryGb: 20 },
    inputs: [
      { key: 'prompt', label: 'Prompt', type: 'textarea', required: true, placeholder: 'Describe the video…', maxLength: 2000 },
    ],
    params: [
      { key: 'duration', label: 'Duration (sec)', type: 'integer', default: 6, min: 2, max: 12, group: 'General' },
      { key: 'fps', label: 'FPS', type: 'select', default: 8, options: [{ label: '8', value: 8 }, { label: '16', value: 16 }], group: 'General' },
      { key: 'steps', label: 'Steps', type: 'integer', default: 50, min: 20, max: 100, group: 'Advanced' },
      { key: 'cfg_scale', label: 'CFG Scale', type: 'slider', default: 6.0, min: 1, max: 15, step: 0.5, group: 'Advanced' },
    ],
    outputs: [
      { key: 'video', label: 'Generated Video', type: 'video_url' },
    ],
  },

  // ── Vision / Image Understanding ──────────────────────────────────────────
  {
    name: 'LLaVA 1.6 34B',
    provider: 'UW/Microsoft',
    mode: 'batch',
    description: 'Vision-language model that answers questions about images with detailed reasoning.',
    tags: ['vision', 'multimodal', 'open-source', 'vqa'],
    costPerRun: 4.0,
    year: 2024,
    licenseType: 'Apache 2.0',
    huggingfaceUrl: 'https://huggingface.co/liuhaotian/llava-v1.6-34b',
    runtimeConfig: { maxRuntimeSecs: 120, gpuMemoryGb: 20 },
    inputs: [
      { key: 'image', label: 'Image', type: 'image', required: true, accept: 'image/*' },
      { key: 'prompt', label: 'Question', type: 'text', placeholder: 'Ask about the image…' },
    ],
    params: [
      { key: 'max_tokens', label: 'Max Tokens', type: 'integer', default: 512, min: 1, max: 4096, group: 'Generation' },
      { key: 'temperature', label: 'Temperature', type: 'slider', default: 0.2, min: 0, max: 1, step: 0.05, group: 'Advanced' },
    ],
    outputs: [
      { key: 'text', label: 'Response', type: 'text' },
    ],
  },
  {
    name: 'CogVLM2',
    provider: 'THUDM',
    mode: 'interactive',
    description: 'Multimodal model excelling at OCR, chart reading, and visual question answering.',
    tags: ['vision', 'multimodal', 'open-source', 'ocr'],
    costPerRun: 3.5,
    creditsPerMin: 1.8,
    year: 2024,
    licenseType: 'Apache 2.0',
    huggingfaceUrl: 'https://huggingface.co/THUDM/cogvlm2-llama3-chat-19B',
    runtimeConfig: { maxRuntimeSecs: 90, gpuMemoryGb: 16 },
    inputs: [
      { key: 'image', label: 'Image', type: 'image', required: true, accept: 'image/*' },
      { key: 'prompt', label: 'Question', type: 'text', placeholder: 'Ask about the image…' },
    ],
    params: [
      { key: 'max_tokens', label: 'Max Tokens', type: 'integer', default: 512, min: 1, max: 4096, group: 'Generation' },
      { key: 'temperature', label: 'Temperature', type: 'slider', default: 0.2, min: 0, max: 1, step: 0.05, group: 'Advanced' },
    ],
    outputs: [
      { key: 'text', label: 'Response', type: 'text' },
    ],
  },
  {
    name: 'BLIP-2',
    provider: 'Salesforce',
    mode: 'batch',
    description: 'Efficient vision-language model for image captioning and visual QA using frozen LLMs.',
    tags: ['vision', 'multimodal', 'open-source', 'captioning'],
    costPerRun: 2.0,
    year: 2023,
    licenseType: 'BSD 3-Clause',
    paperUrl: 'https://arxiv.org/abs/2301.12597',
    huggingfaceUrl: 'https://huggingface.co/Salesforce/blip2-opt-2.7b',
    runtimeConfig: { maxRuntimeSecs: 60, gpuMemoryGb: 6 },
    inputs: [
      { key: 'image', label: 'Image', type: 'image', required: true, accept: 'image/*' },
      { key: 'prompt', label: 'Question (optional)', type: 'text', placeholder: 'Ask about the image…' },
    ],
    params: [
      { key: 'max_tokens', label: 'Max Tokens', type: 'integer', default: 256, min: 1, max: 1024, group: 'Generation' },
    ],
    outputs: [
      { key: 'text', label: 'Response', type: 'text' },
    ],
  },

  // ── Embeddings ────────────────────────────────────────────────────────────
  {
    name: 'BGE Large v1.5',
    provider: 'BAAI',
    mode: 'batch',
    description: 'High-quality text embeddings for semantic search, clustering, and RAG pipelines.',
    tags: ['embeddings', 'retrieval', 'open-source', 'rag'],
    costPerRun: 0.5,
    year: 2023,
    licenseType: 'MIT',
    huggingfaceUrl: 'https://huggingface.co/BAAI/bge-large-en-v1.5',
    runtimeConfig: { maxRuntimeSecs: 30, gpuMemoryGb: 2 },
    inputs: [
      { key: 'text', label: 'Text', type: 'textarea', required: true, placeholder: 'Enter text to embed…', maxLength: 8000 },
    ],
    params: [],
    outputs: [
      { key: 'embedding', label: 'Embedding Vector', type: 'json' },
    ],
  },
  {
    name: 'E5 Mistral 7B',
    provider: 'Microsoft',
    mode: 'batch',
    description: 'LLM-based embedding model with top-tier retrieval accuracy on MTEB benchmarks.',
    tags: ['embeddings', 'retrieval', 'open-source', 'rag'],
    costPerRun: 1.5,
    year: 2024,
    licenseType: 'MIT',
    huggingfaceUrl: 'https://huggingface.co/intfloat/e5-mistral-7b-instruct',
    runtimeConfig: { maxRuntimeSecs: 60, gpuMemoryGb: 8 },
    inputs: [
      { key: 'text', label: 'Text', type: 'textarea', required: true, placeholder: 'Enter text to embed…', maxLength: 8000 },
      { key: 'instruction', label: 'Task Instruction', type: 'text', placeholder: 'e.g., Retrieve relevant passages…', description: 'Prefix instruction for the embedding task' },
    ],
    params: [],
    outputs: [
      { key: 'embedding', label: 'Embedding Vector', type: 'json' },
    ],
  },
  {
    name: 'Nomic Embed Text v1.5',
    provider: 'Nomic AI',
    mode: 'batch',
    description: 'Fully open-source embedding model with 8K context and strong retrieval performance.',
    tags: ['embeddings', 'retrieval', 'open-source', 'rag', 'long-context'],
    costPerRun: 0.5,
    year: 2024,
    licenseType: 'Apache 2.0',
    websiteUrl: 'https://www.nomic.ai/',
    huggingfaceUrl: 'https://huggingface.co/nomic-ai/nomic-embed-text-v1.5',
    runtimeConfig: { maxRuntimeSecs: 30, gpuMemoryGb: 2 },
    inputs: [
      { key: 'text', label: 'Text', type: 'textarea', required: true, placeholder: 'Enter text to embed…', maxLength: 8000 },
    ],
    params: [
      { key: 'dimensionality', label: 'Dimensions', type: 'select', default: 768, options: [{ label: '64', value: 64 }, { label: '128', value: 128 }, { label: '256', value: 256 }, { label: '768', value: 768 }], group: 'General', description: 'Matryoshka embedding dimensionality' },
    ],
    outputs: [
      { key: 'embedding', label: 'Embedding Vector', type: 'json' },
    ],
  },

  // ── 3D / Other ──────────────────────────────────────────────────────────
  {
    name: 'Shap-E',
    provider: 'OpenAI',
    mode: 'batch',
    description: 'Generates 3D objects from text prompts as implicit neural representations or meshes.',
    tags: ['3d', 'generation', 'open-source'],
    costPerRun: 4.0,
    year: 2023,
    licenseType: 'MIT',
    paperUrl: 'https://arxiv.org/abs/2305.02463',
    huggingfaceUrl: 'https://huggingface.co/openai/shap-e',
    runtimeConfig: { maxRuntimeSecs: 180, gpuMemoryGb: 8 },
    inputs: [
      { key: 'prompt', label: 'Prompt', type: 'textarea', required: true, placeholder: 'Describe the 3D object…', maxLength: 500 },
    ],
    params: [
      { key: 'steps', label: 'Steps', type: 'integer', default: 64, min: 16, max: 128, group: 'Generation' },
      { key: 'format', label: 'Output Format', type: 'select', default: 'glb', options: [{ label: 'GLB', value: 'glb' }, { label: 'OBJ', value: 'obj' }, { label: 'PLY', value: 'ply' }], group: 'General' },
    ],
    outputs: [
      { key: 'model_file', label: '3D Model', type: 'file_download' },
    ],
  },
  {
    name: 'TripoSR',
    provider: 'Stability AI',
    mode: 'batch',
    description: 'Fast single-image-to-3D reconstruction producing textured meshes in under a second.',
    tags: ['3d', 'reconstruction', 'open-source', 'fast'],
    costPerRun: 3.0,
    year: 2024,
    licenseType: 'MIT',
    websiteUrl: 'https://stability.ai/',
    huggingfaceUrl: 'https://huggingface.co/stabilityai/TripoSR',
    runtimeConfig: { maxRuntimeSecs: 30, gpuMemoryGb: 6 },
    inputs: [
      { key: 'image', label: 'Source Image', type: 'image', required: true, accept: 'image/*' },
    ],
    params: [
      { key: 'format', label: 'Output Format', type: 'select', default: 'glb', options: [{ label: 'GLB', value: 'glb' }, { label: 'OBJ', value: 'obj' }], group: 'General' },
      { key: 'foreground_ratio', label: 'Foreground Ratio', type: 'slider', default: 0.85, min: 0.5, max: 1.0, step: 0.05, group: 'Advanced', description: 'Ratio of foreground in the image' },
    ],
    outputs: [
      { key: 'model_file', label: '3D Model', type: 'file_download' },
    ],
  },
];

async function main() {
  console.log(`Seeding ${models.length} AI models...`);

  for (const model of models) {
    const slug = slugify(model.name);
    const { creditsPerMin, year, licenseType, version, websiteUrl, paperUrl, huggingfaceUrl, longDescription, runtimeConfig, examples, ...rest } = model;
    await prisma.aIModel.upsert({
      where: { slug },
      update: {
        ...rest,
        creditsPerMin: creditsPerMin ?? null,
        year: year ?? null,
        version: version ?? null,
        licenseType: licenseType ?? null,
        websiteUrl: websiteUrl ?? null,
        paperUrl: paperUrl ?? null,
        huggingfaceUrl: huggingfaceUrl ?? null,
        longDescription: longDescription ?? null,
        runtimeConfig: runtimeConfig ?? null,
        examples: (examples ?? []) as any,
      },
      create: {
        slug,
        ...rest,
        creditsPerMin: creditsPerMin ?? null,
        year: year ?? null,
        version: version ?? null,
        licenseType: licenseType ?? null,
        websiteUrl: websiteUrl ?? null,
        paperUrl: paperUrl ?? null,
        huggingfaceUrl: huggingfaceUrl ?? null,
        longDescription: longDescription ?? null,
        runtimeConfig: runtimeConfig ?? null,
        examples: (examples ?? []) as any,
      },
    });
    console.log(`  ✓ ${model.name}`);
  }

  console.log('Seeding complete.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
