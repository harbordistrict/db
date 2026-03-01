import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const models = [
  // ── Text Generation (LLMs) ──────────────────────────────────────────────────
  {
    name: 'Llama 3 70B',
    provider: 'Meta',
    modality: 'text-to-text',
    description: 'Meta\'s largest open-source LLM — strong general-purpose reasoning and instruction following.',
    costPerRun: 5.0,
  },
  {
    name: 'Llama 3 8B',
    provider: 'Meta',
    modality: 'text-to-text',
    description: 'Lightweight Llama 3 variant optimized for speed with solid reasoning capabilities.',
    costPerRun: 1.5,
  },
  {
    name: 'Mistral 7B',
    provider: 'Mistral AI',
    modality: 'text-to-text',
    description: 'Compact and efficient 7B parameter model with strong performance for its size.',
    costPerRun: 1.0,
  },
  {
    name: 'Mixtral 8x7B',
    provider: 'Mistral AI',
    modality: 'text-to-text',
    description: 'Mixture-of-experts model combining 8 expert networks for high-quality text generation.',
    costPerRun: 4.0,
  },
  {
    name: 'Mistral Large',
    provider: 'Mistral AI',
    modality: 'text-to-text',
    description: 'Mistral\'s flagship model with top-tier reasoning, multilingual, and code capabilities.',
    costPerRun: 8.0,
  },
  {
    name: 'CodeLlama 34B',
    provider: 'Meta',
    modality: 'text-to-text',
    description: 'Specialized code generation model fine-tuned for programming tasks.',
    costPerRun: 4.0,
  },
  {
    name: 'CodeLlama 7B',
    provider: 'Meta',
    modality: 'text-to-text',
    description: 'Lightweight code-focused model ideal for autocomplete and simple generation tasks.',
    costPerRun: 1.0,
  },
  {
    name: 'Gemma 2 27B',
    provider: 'Google',
    modality: 'text-to-text',
    description: 'Google\'s open model built from Gemini research, strong at reasoning and summarization.',
    costPerRun: 4.5,
  },
  {
    name: 'Gemma 2 9B',
    provider: 'Google',
    modality: 'text-to-text',
    description: 'Efficient mid-size model from Google with excellent instruction following.',
    costPerRun: 2.0,
  },
  {
    name: 'Phi-3 Medium',
    provider: 'Microsoft',
    modality: 'text-to-text',
    description: 'Microsoft\'s compact model trained on high-quality data, punches above its weight class.',
    costPerRun: 2.5,
  },
  {
    name: 'Phi-3 Mini',
    provider: 'Microsoft',
    modality: 'text-to-text',
    description: 'Ultra-small 3.8B model suitable for edge deployment and low-latency applications.',
    costPerRun: 0.5,
  },
  {
    name: 'Qwen 2 72B',
    provider: 'Alibaba',
    modality: 'text-to-text',
    description: 'Alibaba\'s large multilingual model with strong math and coding performance.',
    costPerRun: 6.0,
  },
  {
    name: 'Falcon 40B',
    provider: 'TII',
    modality: 'text-to-text',
    description: 'Open-source LLM from the Technology Innovation Institute trained on high-quality web data.',
    costPerRun: 4.5,
  },
  {
    name: 'Yi 34B',
    provider: '01.AI',
    modality: 'text-to-text',
    description: 'Bilingual English-Chinese model with strong long-context understanding up to 200K tokens.',
    costPerRun: 3.5,
  },
  {
    name: 'DeepSeek Coder V2',
    provider: 'DeepSeek',
    modality: 'text-to-text',
    description: 'Code-specialized model supporting 300+ programming languages with fill-in-the-middle capability.',
    costPerRun: 3.0,
  },
  {
    name: 'StarCoder2 15B',
    provider: 'BigCode',
    modality: 'text-to-text',
    description: 'Open-source code model trained on The Stack v2 covering 600+ programming languages.',
    costPerRun: 2.5,
  },

  // ── Image Generation ────────────────────────────────────────────────────────
  {
    name: 'Stable Diffusion XL',
    provider: 'Stability AI',
    modality: 'text-to-image',
    description: 'High-quality image generation from text prompts with fine-grained control.',
    costPerRun: 3.0,
  },
  {
    name: 'Stable Diffusion 3',
    provider: 'Stability AI',
    modality: 'text-to-image',
    description: 'Next-gen diffusion model with improved text rendering, anatomy, and prompt adherence.',
    costPerRun: 4.0,
  },
  {
    name: 'FLUX.1 Pro',
    provider: 'Black Forest Labs',
    modality: 'text-to-image',
    description: 'State-of-the-art image generation with exceptional photorealism and prompt accuracy.',
    costPerRun: 5.0,
  },
  {
    name: 'FLUX.1 Schnell',
    provider: 'Black Forest Labs',
    modality: 'text-to-image',
    description: 'Fast variant of FLUX optimized for speed — generates images in 1-4 steps.',
    costPerRun: 1.5,
  },
  {
    name: 'Kandinsky 3',
    provider: 'Sber',
    modality: 'text-to-image',
    description: 'Russian-developed image generator with strong artistic style variety and multilingual prompts.',
    costPerRun: 2.0,
  },
  {
    name: 'PixArt-Sigma',
    provider: 'PixArt',
    modality: 'text-to-image',
    description: 'Efficient transformer-based image generation supporting resolutions up to 4K.',
    costPerRun: 2.5,
  },
  {
    name: 'Playground v2.5',
    provider: 'Playground AI',
    modality: 'text-to-image',
    description: 'Aesthetic-focused image model that excels at color, contrast, and artistic composition.',
    costPerRun: 2.0,
  },

  // ── Audio / Speech ──────────────────────────────────────────────────────────
  {
    name: 'Whisper Large V3',
    provider: 'OpenAI',
    modality: 'audio-to-text',
    description: 'State-of-the-art speech recognition supporting 99 languages with timestamp output.',
    costPerRun: 2.0,
  },
  {
    name: 'Whisper Medium',
    provider: 'OpenAI',
    modality: 'audio-to-text',
    description: 'Mid-size Whisper variant balancing transcription accuracy and processing speed.',
    costPerRun: 1.0,
  },
  {
    name: 'Bark',
    provider: 'Suno',
    modality: 'text-to-audio',
    description: 'Text-to-speech model capable of generating realistic speech, music, and sound effects.',
    costPerRun: 2.5,
  },
  {
    name: 'MusicGen Large',
    provider: 'Meta',
    modality: 'text-to-audio',
    description: 'Generates high-quality music from text descriptions — supports melody conditioning.',
    costPerRun: 3.5,
  },
  {
    name: 'XTTS v2',
    provider: 'Coqui',
    modality: 'text-to-audio',
    description: 'Multilingual voice cloning and text-to-speech with just a 6-second reference clip.',
    costPerRun: 2.0,
  },
  {
    name: 'Seamless M4T v2',
    provider: 'Meta',
    modality: 'audio-to-text',
    description: 'Multimodal translation model — speech-to-text and text-to-speech across 100 languages.',
    costPerRun: 3.0,
  },

  // ── Video Generation ────────────────────────────────────────────────────────
  {
    name: 'Stable Video Diffusion',
    provider: 'Stability AI',
    modality: 'image-to-video',
    description: 'Generates short video clips from a single image with controllable motion and frame rate.',
    costPerRun: 8.0,
  },
  {
    name: 'AnimateDiff',
    provider: 'ByteDance',
    modality: 'text-to-video',
    description: 'Turns text prompts into animated sequences using a motion module on top of diffusion.',
    costPerRun: 6.0,
  },
  {
    name: 'CogVideoX',
    provider: 'THUDM',
    modality: 'text-to-video',
    description: 'Open-source video generation model with coherent motion and multi-second clip output.',
    costPerRun: 7.0,
  },

  // ── Vision / Image Understanding ────────────────────────────────────────────
  {
    name: 'LLaVA 1.6 34B',
    provider: 'UW/Microsoft',
    modality: 'image-to-text',
    description: 'Vision-language model that answers questions about images with detailed reasoning.',
    costPerRun: 4.0,
  },
  {
    name: 'CogVLM2',
    provider: 'THUDM',
    modality: 'image-to-text',
    description: 'Multimodal model excelling at OCR, chart reading, and visual question answering.',
    costPerRun: 3.5,
  },
  {
    name: 'BLIP-2',
    provider: 'Salesforce',
    modality: 'image-to-text',
    description: 'Efficient vision-language model for image captioning and visual QA using frozen LLMs.',
    costPerRun: 2.0,
  },

  // ── Embeddings ──────────────────────────────────────────────────────────────
  {
    name: 'BGE Large v1.5',
    provider: 'BAAI',
    modality: 'text-to-embedding',
    description: 'High-quality text embeddings for semantic search, clustering, and RAG pipelines.',
    costPerRun: 0.5,
  },
  {
    name: 'E5 Mistral 7B',
    provider: 'Microsoft',
    modality: 'text-to-embedding',
    description: 'LLM-based embedding model with top-tier retrieval accuracy on MTEB benchmarks.',
    costPerRun: 1.5,
  },
  {
    name: 'Nomic Embed Text v1.5',
    provider: 'Nomic AI',
    modality: 'text-to-embedding',
    description: 'Fully open-source embedding model with 8K context and strong retrieval performance.',
    costPerRun: 0.5,
  },

  // ── 3D / Other ──────────────────────────────────────────────────────────────
  {
    name: 'Shap-E',
    provider: 'OpenAI',
    modality: 'text-to-3d',
    description: 'Generates 3D objects from text prompts as implicit neural representations or meshes.',
    costPerRun: 4.0,
  },
  {
    name: 'TripoSR',
    provider: 'Stability AI',
    modality: 'image-to-3d',
    description: 'Fast single-image-to-3D reconstruction producing textured meshes in under a second.',
    costPerRun: 3.0,
  },
];

async function main() {
  console.log(`Seeding ${models.length} AI models...`);

  for (const model of models) {
    await prisma.aIModel.upsert({
      where: { id: model.name.toLowerCase().replace(/\s+/g, '-') },
      update: {},
      create: {
        id: model.name.toLowerCase().replace(/\s+/g, '-'),
        ...model,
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
