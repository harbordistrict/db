import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const models = [
  {
    name: 'Llama 3 70B',
    provider: 'Meta',
    modality: 'text-to-text',
    description: 'Meta\'s largest open-source LLM — strong general-purpose reasoning and instruction following.',
    costPerRun: 5.0,
  },
  {
    name: 'Mistral 7B',
    provider: 'Mistral AI',
    modality: 'text-to-text',
    description: 'Compact and efficient 7B parameter model with strong performance for its size.',
    costPerRun: 1.0,
  },
  {
    name: 'Stable Diffusion XL',
    provider: 'Stability AI',
    modality: 'text-to-image',
    description: 'High-quality image generation from text prompts with fine-grained control.',
    costPerRun: 3.0,
  },
  {
    name: 'Whisper Large V3',
    provider: 'OpenAI',
    modality: 'audio-to-text',
    description: 'State-of-the-art speech recognition supporting 99 languages.',
    costPerRun: 2.0,
  },
  {
    name: 'CodeLlama 34B',
    provider: 'Meta',
    modality: 'text-to-text',
    description: 'Specialized code generation model fine-tuned for programming tasks.',
    costPerRun: 4.0,
  },
  {
    name: 'Bark',
    provider: 'Suno',
    modality: 'text-to-audio',
    description: 'Text-to-speech model capable of generating realistic speech, music, and sound effects.',
    costPerRun: 2.5,
  },
];

async function main() {
  console.log('Seeding AI models...');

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
