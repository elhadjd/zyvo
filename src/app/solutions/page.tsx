import SolutionsIndexPage from '@/views/SolutionsIndexPage';
import { staticPageMetadata } from '@/lib/page-metadata';
import JsonLd from '@/components/JsonLd';
import { getBreadcrumbSchema, getSoftwareApplicationSchema } from '@/data/structured-data';
import { SITE_URL } from '@/data/site';

export const metadata = staticPageMetadata.solutions;

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: 'Home', url: SITE_URL },
            { name: 'Solutions', url: `${SITE_URL}/solutions` },
          ]),
          getSoftwareApplicationSchema(),
        ]}
      />
      <SolutionsIndexPage />
    </>
  );
}
