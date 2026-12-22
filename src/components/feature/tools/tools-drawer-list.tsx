import { BrandGroupList } from '@/components/feature/brand';

import { moreTools } from './tools-data';

/** Content of the drawer; a default export, as `BrandDrawer` loads it on demand. */
export default function ToolsDrawerList() {
  return <BrandGroupList groups={moreTools} />;
}
