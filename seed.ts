import { Prisma, PrismaClient } from '@prisma/client';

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
  imageTag?: string;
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
    longDescription: 'Llama 3 8B is the smaller sibling in Meta\'s Llama 3 family, designed for low-latency inference without sacrificing quality. With 8 billion parameters, it delivers strong instruction-following and conversational abilities while running efficiently on a single consumer GPU. Ideal for interactive chat applications and real-time assistants.',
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
    longDescription: 'Mistral 7B is a 7.3 billion parameter model that consistently outperforms larger models on many benchmarks. It uses grouped-query attention (GQA) for faster inference and sliding window attention (SWA) to handle longer sequences efficiently. Released under Apache 2.0, it set a new standard for small, open-source language models.',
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
    longDescription: 'Mixtral 8x7B is a sparse mixture-of-experts (MoE) model that routes each token through 2 of 8 expert networks, achieving the quality of a 45B dense model while only using 13B active parameters per forward pass. This architecture delivers exceptional throughput and quality, particularly excelling at math, code generation, and multilingual tasks.',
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
    longDescription: "Mistral Large is Mistral AI's most capable model, designed for complex reasoning, multilingual understanding, and advanced code generation. It supports a 32K context window and excels at structured output, function calling, and nuanced instruction following. Positioned as a competitive alternative to GPT-4 class models.",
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
    longDescription: 'CodeLlama 34B is Meta\'s largest code-specialized model, built on top of Llama 2 and fine-tuned on 500B tokens of code data. It supports infilling, long-context code understanding (up to 100K tokens), and instruction-following for programming tasks. Supports Python, JavaScript, TypeScript, C++, Java, and many more languages.',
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
    longDescription: 'CodeLlama 7B is the smallest variant in Meta\'s CodeLlama family, optimized for fast code completion and generation. Despite its compact size, it handles autocomplete, simple refactoring, and code explanation effectively. Its low latency makes it ideal for IDE integrations and real-time coding assistance.',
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
    longDescription: "Gemma 2 27B is Google's largest open-weight model in the Gemma family, built using research and technology from Gemini. It demonstrates strong performance on reasoning, summarization, and knowledge-intensive tasks, rivaling much larger models. Trained with knowledge distillation techniques for improved efficiency.",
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
    longDescription: 'Gemma 2 9B is a mid-size model from Google optimized for instruction following and conversational use. It offers an excellent balance between capability and speed, making it suitable for interactive applications. Built with the same architecture innovations as Gemma 2 27B but tuned for lower-latency deployment.',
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
    longDescription: "Phi-3 Medium is Microsoft's 14B parameter model that punches well above its weight class. Trained on carefully curated, high-quality synthetic and web data, it achieves performance comparable to much larger models on reasoning and knowledge benchmarks. Supports a 128K context window for long-document processing.",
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
    longDescription: 'Phi-3 Mini is a 3.8B parameter model from Microsoft, designed for edge and mobile deployment. Despite its tiny size, it demonstrates strong reasoning and language understanding thanks to training on filtered, high-quality data. It runs efficiently on consumer hardware and even on-device, making it ideal for latency-sensitive applications.',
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
    longDescription: "Qwen 2 72B is Alibaba's flagship open-source LLM with 72 billion parameters. It excels at mathematics, code generation, and multilingual tasks across 29 languages including Chinese, English, French, Spanish, and Arabic. Features a 128K context window and competitive performance against GPT-4 class models on many benchmarks.",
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
    longDescription: 'Falcon 40B is a large language model developed by the Technology Innovation Institute (TII) in Abu Dhabi. Trained on 1 trillion tokens of the RefinedWeb dataset — a massive, deduplicated, and filtered crawl of the internet — it was one of the first truly open models to rival proprietary offerings. Licensed under Apache 2.0 for full commercial use.',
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
    longDescription: 'Yi 34B is a bilingual English-Chinese large language model from 01.AI, founded by AI pioneer Kai-Fu Lee. It features a 200K token context window — one of the longest available — and excels at long-document understanding, summarization, and bilingual reasoning. Trained on a high-quality mix of English and Chinese data.',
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
    longDescription: 'DeepSeek Coder V2 is a code-focused model supporting over 300 programming languages with fill-in-the-middle (FIM) capability. Built using a mixture-of-experts architecture, it handles code completion, generation, debugging, and explanation. Its FIM support makes it particularly useful for IDE-style code insertion tasks.',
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
    longDescription: 'StarCoder2 15B is an open-source code generation model from the BigCode project, trained on The Stack v2 — a 67TB dataset covering over 600 programming languages. It features a 16K context window, fill-in-the-middle capability, and strong performance across code generation, completion, and summarization. Fully open and commercially usable under BigCode OpenRAIL-M.',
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
    longDescription: 'Stable Diffusion XL (SDXL) is Stability AI\'s flagship open-source image generation model. It uses a two-stage pipeline with a base model and a refiner for enhanced detail. With native 1024x1024 resolution, improved text rendering, and a massive community ecosystem of LoRA fine-tunes and ControlNets, SDXL remains one of the most versatile and widely-used image generators.',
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
    longDescription: 'Stable Diffusion 3 is Stability AI\'s next-generation image model using a novel Multimodal Diffusion Transformer (MMDiT) architecture. It dramatically improves text rendering within images, human anatomy accuracy, and prompt adherence compared to SDXL. The model uses three text encoders (CLIP ViT-L, OpenCLIP ViT-bigG, and T5-XXL) for superior prompt understanding.',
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
    longDescription: 'FLUX.1 Pro is the flagship image model from Black Forest Labs (founded by the creators of Stable Diffusion). It delivers state-of-the-art photorealism, exceptional prompt adherence, and superior text rendering. Built on a rectified flow transformer architecture, it represents a significant leap forward in controllable image generation.',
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
    longDescription: 'FLUX.1 Schnell ("fast" in German) is a distilled version of FLUX.1 optimized for rapid generation. It produces high-quality images in just 1-4 diffusion steps — compared to 25-50 steps for standard models — making it ideal for interactive use cases and rapid prototyping. Released under Apache 2.0 for full commercial use.',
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
    longDescription: 'Kandinsky 3 is an image generation model developed by Sber (Russia\'s largest bank and technology company). Named after the abstract painter Wassily Kandinsky, it excels at diverse artistic styles and supports prompts in multiple languages including Russian and English. Uses a latent diffusion architecture with a custom image prior.',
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
    longDescription: 'PixArt-Sigma is a transformer-based image generation model that can produce images at resolutions up to 4K (4096x4096). It uses a Diffusion Transformer (DiT) architecture with a T5 text encoder for strong prompt understanding. Significantly more parameter-efficient than competing models while achieving comparable quality.',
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
    longDescription: 'Playground v2.5 is an aesthetic-focused image generation model fine-tuned to produce images with superior color vibrancy, contrast, and artistic composition. It was specifically optimized on human preference data to generate more visually appealing outputs compared to standard diffusion models. Built on SDXL architecture with custom aesthetic training.',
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
    longDescription: 'Whisper Large V3 is OpenAI\'s most capable automatic speech recognition model, supporting 99 languages with word-level timestamps. Trained on 680,000 hours of multilingual audio data, it handles accents, background noise, and technical jargon robustly. Also supports translation from any supported language to English.',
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
    longDescription: 'Whisper Medium is a mid-size speech recognition model from OpenAI that balances accuracy and speed. With 769M parameters, it processes audio significantly faster than the Large variant while maintaining strong transcription quality for common languages. A good choice when processing time matters more than maximum accuracy.',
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
    longDescription: 'Bark is a transformer-based text-to-audio model from Suno that goes beyond simple TTS. It can generate realistic speech with natural intonation, laughter, sighs, and other non-verbal sounds. It can also produce music and sound effects from text descriptions. Supports multiple languages and speaker presets without fine-tuning.',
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
    longDescription: 'MusicGen Large is Meta\'s 3.3B parameter music generation model that creates high-quality, coherent music from text descriptions. It supports melody conditioning — you can hum or provide a reference melody and it will generate music in that style. Trained on 20K hours of licensed music with a single-stage transformer architecture.',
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
    longDescription: 'XTTS v2 is Coqui\'s cross-lingual text-to-speech model with zero-shot voice cloning. Provide just a 6-second audio clip of any voice, and it can synthesize new speech in that voice across 17 languages. It produces natural-sounding speech with emotion and prosody preservation, making it ideal for dubbing, audiobooks, and personalized assistants.',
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
    longDescription: 'SeamlessM4T v2 is Meta\'s massively multilingual multimodal machine translation model. It supports speech-to-text, text-to-speech, speech-to-speech, and text-to-text translation across nearly 100 languages. A single unified model handles all translation directions, making it uniquely versatile for cross-language communication.',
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
    longDescription: 'Stable Video Diffusion (SVD) extends Stability AI\'s image diffusion architecture to the temporal dimension, generating smooth video clips from a single input image. The model was trained on a large-scale video dataset and uses temporal attention layers to maintain consistency across frames. SVD supports controllable motion intensity and frame rates, making it suitable for creative animation, product visualization, and cinematic effects.',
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
    longDescription: 'AnimateDiff introduces a plug-and-play motion module that can be inserted into existing text-to-image diffusion models to animate them without model-specific tuning. Developed by researchers at ByteDance, it learns transferable motion priors from video data. The architecture allows combining personalized text-to-image checkpoints (like custom Stable Diffusion models) with the motion module, enabling animated content in any artistic style while preserving temporal coherence.',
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
    longDescription: 'CogVideoX is an open-source text-to-video generation model from Tsinghua University\'s THUDM lab. It uses a 3D causal VAE and an expert transformer architecture to generate temporally coherent video clips of up to 12 seconds. The 5B parameter version produces videos with natural motion, scene transitions, and consistent subjects — making it one of the most capable open-source video generation models available.',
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
    longDescription: 'LLaVA (Large Language and Vision Assistant) 1.6 34B is a state-of-the-art open-source vision-language model developed by the University of Wisconsin and Microsoft. It combines a CLIP vision encoder with a 34B parameter Nous-Hermes language model. Version 1.6 introduces dynamic high-resolution image processing, improved OCR capabilities, and stronger visual reasoning — rivaling proprietary models like GPT-4V on many benchmarks while remaining fully open-source.',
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
    longDescription: 'CogVLM2 is a second-generation visual language model from Tsinghua University\'s THUDM lab, built on Llama 3. With 19B parameters and a deep fusion visual-language architecture, it excels at OCR, document understanding, chart interpretation, and visual question answering. CogVLM2 supports interactive conversations about images, making it ideal for real-time analysis of visual content with high accuracy on text-heavy and structured visual inputs.',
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
    longDescription: 'BLIP-2 (Bootstrapped Language-Image Pre-training 2) from Salesforce Research bridges the gap between vision and language using a lightweight Querying Transformer (Q-Former) that connects a frozen image encoder with a frozen large language model. This approach dramatically reduces training costs while achieving strong performance on image captioning, visual question answering, and image-text retrieval. BLIP-2 is one of the most efficient multimodal models available.',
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
    longDescription: 'BGE (BAAI General Embedding) Large v1.5 is a 335M parameter embedding model from the Beijing Academy of Artificial Intelligence. It produces 1024-dimensional embeddings optimized for semantic search, passage retrieval, and clustering. Trained with RetroMAE pre-training and contrastive learning on curated data, BGE Large v1.5 achieves top-tier scores on the MTEB benchmark while remaining lightweight enough for real-time retrieval in RAG (Retrieval-Augmented Generation) pipelines.',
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
    longDescription: 'E5 Mistral 7B Instruct is Microsoft\'s flagship embedding model that leverages the Mistral 7B LLM as its backbone. By fine-tuning the full language model for embedding tasks with instruction-based prompting, it achieves state-of-the-art retrieval accuracy on the MTEB benchmark. The model supports task-specific instructions (e.g., "Retrieve passages about…") that improve embedding quality for different downstream applications including search, classification, and clustering.',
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
    longDescription: 'Nomic Embed Text v1.5 is a fully open-source, open-data embedding model from Nomic AI. It supports 8,192 token context length and Matryoshka representation learning, allowing you to truncate embeddings to smaller dimensions (64, 128, 256, or 768) while retaining most of the retrieval quality. This makes it highly flexible for balancing accuracy vs. storage/compute costs. The model and all training data are publicly available, making it fully auditable and reproducible.',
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
    longDescription: 'Shap-E is OpenAI\'s text-to-3D generative model that produces 3D assets from natural language descriptions. Unlike prior approaches that generate a single output representation, Shap-E generates the parameters of implicit functions that can be rendered as both neural radiance fields (NeRFs) and textured meshes. This dual representation makes the outputs versatile — suitable for visualization, game assets, 3D printing, and further editing in 3D software. Outputs can be exported as GLB, OBJ, or PLY formats.',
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
    longDescription: 'TripoSR is an ultra-fast 3D reconstruction model from Stability AI and Tripo that generates a textured 3D mesh from a single image in under one second. It uses a transformer-based architecture with a triplane-NeRF representation, producing high-quality geometry and appearance. TripoSR is particularly well-suited for rapid prototyping, e-commerce product visualization, and augmented reality applications where speed and mesh quality are both critical.',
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

  // ── Ollama (local inference) ───────────────────────────────────────────────
  {
    name: 'TinyLlama 1.1B',
    provider: 'ollama',
    mode: 'batch',
    imageTag: 'tinyllama',
    description: 'Ultra-lightweight 1.1B parameter model for local testing via Ollama. Fast CPU inference.',
    longDescription: 'TinyLlama is a compact 1.1 billion parameter language model trained on 3 trillion tokens. Despite its small size, it delivers surprisingly coherent text generation and basic instruction following. Runs locally via Ollama with no GPU required — ideal for testing inference pipelines end-to-end.',
    tags: ['llm', 'text-generation', 'open-source', 'local', 'fast'],
    costPerRun: 0,
    creditsPerMin: 0.01,
    year: 2024,
    version: '1.1',
    licenseType: 'Apache 2.0',
    huggingfaceUrl: 'https://huggingface.co/TinyLlama/TinyLlama-1.1B-Chat-v1.0',
    runtimeConfig: { maxRuntimeSecs: 600, gpuMemoryGb: 0 },
    examples: [
      { title: 'Simple question', inputs: { prompt: 'What is the capital of France?' } },
      { title: 'Creative writing', inputs: { prompt: 'Write a haiku about programming.' } },
    ],
    inputs: [
      { key: 'prompt', label: 'Prompt', type: 'textarea', required: true, placeholder: 'Enter your prompt…', maxLength: 4000 },
    ],
    params: [
      { key: 'temperature', label: 'Temperature', type: 'slider', default: 0.7, min: 0, max: 2, step: 0.05, group: 'Generation' },
      { key: 'max_tokens', label: 'Max Tokens', type: 'integer', default: 512, min: 1, max: 2048, group: 'Generation' },
    ],
    outputs: [
      { key: 'text', label: 'Response', type: 'markdown' },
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
        runtimeConfig: runtimeConfig ?? Prisma.DbNull,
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
        runtimeConfig: runtimeConfig ?? Prisma.DbNull,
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
