export const VALID = ['low', 'medium', 'high'] as const;

export type Priority = (typeof VALID)[number];

export function normalizePriority(value: unknown): Priority {
  // 1. Jika value bkn string, kembalikn 'medium'
  if (typeof value !== 'string') return 'medium';

  // 2. Hapus spasi di awal dn akhir, lalu ubah kehuruf kecil
  const normalized = value.trim().toLowerCase();

  // 3. Jika hasilnya ada diVALID, kembalikan hasil itu,
  // selain itu kembalikan 'medium'
  if (VALID.includes(normalized as Priority)) {
    return normalized as Priority;
  }

  return 'medium';
}

export interface SuggestedPriority { priority: Priority; 
                                    reason: string; }
  
  export function parseAiPriority(data: any): SuggestedPriority {
    // 1. Ambil teks jawaban model dari data
    const content = data?.choices?.[0]?.message?.content;
  
    if (typeof content !== 'string') {
      throw new Error('Respons AI kosong');
    }
  
    // 2. Ubah teks JSON menjadi objek
    let parsed: any;
  
    try {
      parsed = JSON.parse(content);
    } catch {
      throw new Error('Respons AI tidak valid');
    }
  
    // 3. Ambil reason, hps spasi awal/akhir dn ptong max 200 karkter
    const reason =
      typeof parsed?.reason === 'string'
        ? parsed.reason.trim().slice(0, 200)
        : '';
  
    return {
      priority: normalizePriority(parsed?.priority),
      reason: reason || 'Tidak ada alasan',
    };
  }  
