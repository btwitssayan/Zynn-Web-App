import type { Product } from './types'

export interface ChatReply {
  lines: string[]
  productIds?: string[]
}

// Canned replies stand in for the Zynn assistant until a backend is wired up.
export function replyFor(text: string, p?: Product): ChatReply {
  const t = text.toLowerCase()
  if (t.includes('oily') || t.includes('oily skin'))
    return {
      lines: ['Gel textures and niacinamide suit oily skin best.', 'These keep oil and shine in check without feeling heavy.'],
      productIds: ['minimalist-niacinamide', 'dermaco-niacinamide'],
    }
  if (t.includes('dry skin') || (t.includes('dry') && t.includes('skin')))
    return {
      lines: ['For dry skin, look for ceramides and hyaluronic acid.', "This moisturiser locks in hydration without clogging pores."],
      productIds: ['reequil-moisturiser', 'minimalist-b5'],
    }
  if (t.includes('vitamin c'))
    return {
      lines: [
        'Yes, you can use them together.',
        'Apply vitamin C first, let it absorb, then this serum.',
        'If your skin feels irritated, use one in the morning and one at night.',
      ],
    }
  if (t.includes('cheaper'))
    return {
      lines: ['Here are a few cheaper picks.'],
      productIds: ['lakme-9to5-lip', 'dermaco-niacinamide'],
    }
  if (t.includes('face wash') || t.includes('cleanser') || t.includes('skin type') || t.includes('skin care') || t.includes('skincare'))
    return {
      lines: ['Here are a few picks based on what you asked for.'],
      productIds: ['minimalist-niacinamide', 'reequil-moisturiser', 'minimalist-b5'],
    }
  if (t.includes('vegan'))
    return { lines: ['The masalas and vegetables are plant based.', 'Butter is dairy, so swap it for oil or a plant-based spread.'] }
  if (t.includes('spicy')) return { lines: ['Use 1 tbsp masala instead of 2.', 'Halve the Kashmiri chilli, or leave it out.'] }
  if (t.includes('help'))
    return { lines: ['I can find products from a reel, compare prices across stores, and place orders for you.', 'What do you need help with?'] }
  if (p)
    return {
      lines: [
        `${p.short} is from ${p.brand}.`,
        p.offers.length ? `It's available on ${p.offers.map((o) => o.store).join(' and ')}.` : 'You can buy it on the stores listed in the product sheet.',
        'Ask me about ingredients, skin type or cheaper swaps.',
      ],
    }
  return { lines: ["I'm on it.", "Share a reel or tell me what you need, and I'll find the products and the best prices."] }
}
