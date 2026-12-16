import type { Metadata } from 'next';

import { Button } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { PageTemplate } from '@/components/ui/page-template';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <PageTemplate
      h1="Page not found"
      heroDescription={<p>There is no page at this address.</p>}
    >
      <Container as="section">
        <Button href="/">Go to Introduction</Button>
      </Container>
    </PageTemplate>
  );
}
