import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { EmptyState } from '@/components/shared/EmptyState';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/lib/constants';

export function NotFoundPage() {
  return (
    <section className="py-12">
      <EmptyState
        icon={<Compass className="h-5 w-5" />}
        title="Page not found"
        description="The page you requested does not exist."
        action={
          <Link to={ROUTES.DASHBOARD}>
            <Button size="sm">
              <ArrowLeft className="h-3.5 w-3.5" />
              Go to Dashboard
            </Button>
          </Link>
        }
      />
    </section>
  );
}
