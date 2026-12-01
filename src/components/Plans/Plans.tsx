import { AUTOMATION_PLANS } from 'config/site';
import { SECTION_IDS } from 'config/sections';
import PricingSection from './PricingSection';

export default function Plans() {
  return <PricingSection id={SECTION_IDS.plans} namespace="plans" plans={AUTOMATION_PLANS} />;
}
