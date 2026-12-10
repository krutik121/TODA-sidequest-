import { Link } from 'react-router-dom';
import { ArrowLeft, Clock } from 'lucide-react';
import { EmptyState } from '@/components/shared/EmptyState';
import { PageHeader } from '@/components/shared/PageHeader';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/constants';

interface ModulePlaceholderPageProps {
  title: string;
  description: string;
}

export function ModulePlaceholderPage({
  title,
  description,
}: ModulePlaceholderPageProps) {
  return (
    <section className="space-y-6">
      <PageHeader title={title} description={description} />
      <EmptyState
        icon={<Clock className="h-5 w-5" />}
        title={`${title} module is waiting for backend API`}
        description="This screen will be enabled as soon as the corresponding backend endpoints are documented in API.doc.md and marked ready."
        action={
          <Link to={ROUTES.DASHBOARD}>
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Dashboard
            </Button>
          </Link>
        }
      />
    </section>
  );
}
