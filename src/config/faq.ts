export type FaqVariant = 'automation' | 'web';

export const FAQ_KEYS: Record<FaqVariant, readonly string[]> = {
  automation: ['tech', 'tools', 'costs', 'data', 'support', 'remote'],
  web: ['price', 'time', 'automations', 'costs', 'languages', 'remote'],
};
