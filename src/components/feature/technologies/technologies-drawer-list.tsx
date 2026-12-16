import { BrandGroupList } from '@/components/feature/brand';

import { moreTechnologies } from './technologies-data';

/** Content of the drawer; a default export, as `BrandDrawer` loads it on demand. */
export default function TechnologiesDrawerList() {
  return <BrandGroupList groups={moreTechnologies} />;
}
