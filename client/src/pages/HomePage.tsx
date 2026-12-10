import { Link } from 'react-router-dom';
import { Bot, CheckSquare, Map, Target } from 'lucide-react';
import { PageHeader } from '@/components/shared/PageHeader';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ROUTES } from '@/lib/constants';

const MODULES = [
  {
    title: 'Tasks',
    description: 'Manage daily tasks, priorities, due dates, and completion status.',
    to: ROUTES.TASKS,
    icon: CheckSquare,
    status: 'Awaiting API',
  },
  {
    title: 'Learning Goals',
    description: 'Define target skills, weekly study hours, and target dates.',
    to: ROUTES.GOALS,
    icon: Target,
    status: 'Awaiting API',
  },
  {
    title: 'AI Roadmaps',
    description: 'Generate structured learning phases and convert subtasks into tasks.',
    to: ROUTES.ROADMAPS,
    icon: Map,
    status: 'Awaiting API',
  },
  {
    title: 'AI Mentor',
    description: 'Ask your local Gemma 3 mentor for explanations and next steps.',
    to: ROUTES.MENTOR,
    icon: Bot,
    status: 'Awaiting API',
  },
] as const;

export function HomePage() {
  return (
    <section className="space-y-6">
      <PageHeader
        title="Welcome to LearnMate AI"
        description="Set learning goals, generate AI roadmaps, manage tasks, and track your progress locally."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {MODULES.map(({ title, description, to, icon: Icon, status }) => (
          <Link key={to} to={to} className="group block">
            <Card className="h-full transition-colors group-hover:border-primary/50">
              <CardHeader className="flex-row items-start justify-between space-y-0">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                    <Icon className="h-4 w-4" />
                  </div>
                  <CardTitle>{title}</CardTitle>
                </div>
                <Badge variant="secondary">{status}</Badge>
              </CardHeader>
              <CardContent>
                <CardDescription>{description}</CardDescription>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
