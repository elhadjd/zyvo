import IntegrationsPage from '@/views/IntegrationsPage';
import { staticPageMetadata } from '@/lib/page-metadata';
import JsonLd from '@/components/JsonLd';
import { getBreadcrumbSchema } from '@/data/structured-data';
import { SITE_URL } from '@/data/site';

export const metadata = staticPageMetadata.integrations;

export default function Page() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbSchema([
          { name: 'Home', url: SITE_URL },
          { name: 'Integrations & API', url: `${SITE_URL}/integrations` },
        ])}
      />
      <IntegrationsPage />
    </>
  );
}
