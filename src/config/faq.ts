export type FaqVariant = 'automation' | 'web';

export const FAQ_KEYS: Record<FaqVariant, readonly string[]> = {
  automation: ['price', 'time', 'tools', 'data', 'needs', 'tech', 'costs', 'support', 'remote'],
  web: ['price', 'time', 'tools', 'data', 'needs', 'automations', 'costs', 'languages', 'remote'],
};
