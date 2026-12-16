import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Tedaviler: src/content/tedaviler/ içindeki her .md dosyası bir sayfa olur.
 * Yeni bir tedavi eklemek için mevcut bir dosyayı kopyalayıp düzenleyin.
 */
const tedaviler = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tedaviler' }),
  schema: z.object({
    title: z.string(),
    /** Kısa, halk dilinde açıklama (başlığın altında görünür) */
    plain: z.string().optional(),
    /** "ayak": ayak ve ayak bileği; "diger": diğer ortopedik alanlar */
    group: z.enum(['ayak', 'diger']),
    /** Ön ayak, Arka ayak, Ayak bileği, Ayak yapısı, Travma ... */
    region: z.string(),
    /** Hastanın hissettiği şikayet, tek cümle */
    symptom: z.string(),
    /** Tedavi yaklaşımının özeti, tek-iki cümle */
    summary: z.string(),
    /** Etkileşimli ayak haritasındaki işaret: hangi çizim ve nokta (yalnızca ayak grubu) */
    view: z.enum(['top', 'side']).optional(),
    spot: z.tuple([z.number(), z.number()]).optional(),
    icon: z.string().optional(),
    order: z.number().default(50),
  }),
});

export const collections = { tedaviler };
