import { WEB_PLANS } from 'config/site';
import { SECTION_IDS } from 'config/sections';
import PricingSection from 'components/Plans/PricingSection';

export default function WebServices() {
  return <PricingSection id={SECTION_IDS.web} namespace="web" plans={WEB_PLANS} tone="raised" />;
}
