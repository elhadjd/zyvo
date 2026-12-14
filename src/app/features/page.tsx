import FeaturesPage from '@/views/FeaturesPage';
import { staticPageMetadata } from '@/lib/page-metadata';
import JsonLd from '@/components/JsonLd';
import { getBreadcrumbSchema, getSoftwareApplicationSchema } from '@/data/structured-data';
import { SITE_URL } from '@/data/site';

export const metadata = staticPageMetadata.features;

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: 'Home', url: SITE_URL },
            { name: 'Features', url: `${SITE_URL}/features` },
          ]),
          getSoftwareApplicationSchema(),
        ]}
      />
      <FeaturesPage />
    </>
  );
}
