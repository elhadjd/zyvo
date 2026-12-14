import PricingPage from '@/views/PricingPage';
import { staticPageMetadata } from '@/lib/page-metadata';
import JsonLd from '@/components/JsonLd';
import { getBreadcrumbSchema, getFAQSchema, getSoftwareApplicationSchema } from '@/data/structured-data';
import { faqs } from '@/data/faqs';
import { SITE_URL } from '@/data/site';

export const metadata = staticPageMetadata.pricing;

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: 'Home', url: SITE_URL },
            { name: 'Pricing', url: `${SITE_URL}/pricing` },
          ]),
          getSoftwareApplicationSchema(),
          getFAQSchema(faqs),
        ]}
      />
      <PricingPage />
    </>
  );
}
