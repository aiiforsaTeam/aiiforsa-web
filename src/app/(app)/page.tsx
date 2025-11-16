'use client';

import { LoadingSkeleton } from './_components/LoadingSkeleton';
import {
    Briefcase,
    Calendar,
    FileText,
    AlertCircle,
    Star,
    Trophy,
    Flame,
    Gift,
    Sparkles,
    TrendingUp,
    Plus,
    Clock,
    Award,
    Target,
    CheckCircle2,
    Zap,
} from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import Link from 'next/link';

export default function DashboardPage() {
    const { data: session, status } = useSession();
    const router = useRouter();

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/login');
        }
    }, [status, router]);

    // Get time-based greeting
    const greeting = useMemo(() => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    }, []);

    // Gamified data - TODO: integrate with API
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const userLevel = 5;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const currentXP = 1250;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const nextLevelXP = 1500;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const streak = 7;

    const stats = {
        totalApplications: 24,
        interviewsScheduled: 3,
        offersReceived: 1,
    };

    // Daily quests (gamified recommended actions)
    const dailyQuests = [
        {
            id: 'q1',
            title: 'Apply to 3 jobs',
            xp: 50,
            icon: Briefcase,
            progress: 2,
            target: 3,
            link: '/applied-jobs/grid',
            completed: false,
        },
        {
            id: 'q2',
            title: 'Update your CV',
            xp: 30,
            icon: FileText,
            progress: 0,
            target: 1,
            link: '/resume-builder',
            completed: false,
        },
        {
            id: 'q3',
            title: 'Follow up on applications',
            xp: 40,
            icon: AlertCircle,
            progress: 1,
            target: 3,
            link: '/applied-jobs/kanban',
            completed: false,
        },
    ];

    // Unlocked badges
    const badges = [
        {
            id: 'b1',
            name: 'First Application',
            icon: Star,
            unlocked: true,
            color: 'from-blue-500 to-cyan-500',
        },
        {
            id: 'b2',
            name: 'Interview Pro',
            icon: Trophy,
            unlocked: true,
            color: 'from-yellow-500 to-orange-500',
        },
        {
            id: 'b3',
            name: 'Streak Master',
            icon: Flame,
            unlocked: true,
            color: 'from-red-500 to-pink-500',
        },
        {
            id: 'b4',
            name: 'Offer Secured',
            icon: Gift,
            unlocked: false,
            color: 'from-purple-500 to-indigo-500',
        },
        {
            id: 'b5',
            name: 'Networking Star',
            icon: Sparkles,
            unlocked: false,
            color: 'from-green-500 to-emerald-500',
        },
    ];

    const upcomingInterviews = [
        {
            id: '1',
            company: 'Tech Corp',
            position: 'Senior Developer',
            date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
            time: '2:00 PM',
        },
        {
            id: '2',
            company: 'StartupXYZ',
            position: 'Full Stack Engineer',
            date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
            time: '10:00 AM',
        },
    ];

    // Timeline activity
    const recentActivity = [
        {
            id: '1',
            action: 'Applied to Frontend Developer',
            company: 'Google',
            time: '2h ago',
            type: 'application',
            icon: Briefcase,
        },
        {
            id: '2',
            action: 'Interview scheduled',
            company: 'Microsoft',
            time: '5h ago',
            type: 'interview',
            icon: Calendar,
        },
        {
            id: '3',
            action: 'CV updated',
            company: '',
            time: '1d ago',
            type: 'cv',
            icon: FileText,
        },
        {
            id: '4',
            action: 'Reached interview stage',
            company: 'Amazon',
            time: '2d ago',
            type: 'status',
            icon: TrendingUp,
        },
    ];

    if (status === 'loading') {
        return <LoadingSkeleton />;
    }

    if (!session) {
        return null;
    }

    const getDaysUntil = (date: Date) => {
        const days = Math.ceil(
            (date.getTime() - Date.now()) / (1000 * 60 * 60 * 24),
        );
        if (days === 0) return 'Today';
        if (days === 1) return 'Tomorrow';
        return `${days} days`;
    };

    return (
        <div className="space-y-6 h-full">
            {/* Welcome Banner - Simplified */}
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#cf6318]/20 via-[#1a1a1a]/80 to-[#1a1a1a]/60 p-6 backdrop-blur-sm">
                <div className="absolute right-0 top-0 h-32 w-32 bg-[#cf6318]/20 blur-3xl" />
                <div className="relative">
                    <h1 className="text-2xl md:text-3xl font-bold text-white">
                        {greeting}, {session.user?.name?.split(' ')[0]}! 👋
                    </h1>
                    <p className="mt-2 text-sm text-white/60">
                        Keep up the momentum! You&apos;re doing great.
                    </p>
                </div>
            </div>

            {/* Quick Stats - Icon Rich */}
            <div className="grid gap-4 sm:grid-cols-3">
                <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-blue-500/10 to-[#1a1a1a]/80 p-5 backdrop-blur-sm transition-all hover:border-blue-500/30 hover:shadow-lg hover:shadow-blue-500/10">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-white/60">
                                Applications
                            </p>
                            <p className="mt-1 text-3xl font-bold text-white">
                                {stats.totalApplications}
                            </p>
                        </div>
                        <div className="rounded-full bg-blue-500/20 p-3">
                            <Briefcase className="h-6 w-6 text-blue-400" />
                        </div>
                    </div>
                </div>

                <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-green-500/10 to-[#1a1a1a]/80 p-5 backdrop-blur-sm transition-all hover:border-green-500/30 hover:shadow-lg hover:shadow-green-500/10">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-white/60">Interviews</p>
                            <p className="mt-1 text-3xl font-bold text-white">
                                {stats.interviewsScheduled}
                            </p>
                        </div>
                        <div className="rounded-full bg-green-500/20 p-3">
                            <Calendar className="h-6 w-6 text-green-400" />
                        </div>
                    </div>
                </div>

                <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-yellow-500/10 to-[#1a1a1a]/80 p-5 backdrop-blur-sm transition-all hover:border-yellow-500/30 hover:shadow-lg hover:shadow-yellow-500/10">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-white/60">Offers</p>
                            <p className="mt-1 text-3xl font-bold text-white">
                                {stats.offersReceived}
                            </p>
                        </div>
                        <div className="rounded-full bg-yellow-500/20 p-3">
                            <Gift className="h-6 w-6 text-yellow-400" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                {/* Daily Quests */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Target className="h-5 w-5 text-[#cf6318]" />
                                <CardTitle className="text-white">
                                    Daily Quests
                                </CardTitle>
                            </div>
                            <Badge className="bg-[#cf6318]/20 text-[#cf6318] border-[#cf6318]/30">
                                {dailyQuests.filter(q => q.completed).length}/
                                {dailyQuests.length}
                            </Badge>
                        </div>
                        <CardDescription className="text-white/60">
                            Complete quests to earn XP and level up
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {dailyQuests.map(quest => {
                            const Icon = quest.icon;
                            const progress =
                                (quest.progress / quest.target) * 100;
                            return (
                                <Link
                                    key={quest.id}
                                    href={quest.link}
                                    className="group block rounded-lg border border-white/10 bg-white/5 p-4 transition-all hover:border-[#cf6318]/30 hover:bg-white/10"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex min-w-0 flex-1 items-start gap-3">
                                            <div className="rounded-lg bg-[#cf6318]/20 p-2">
                                                <Icon className="h-4 w-4 text-[#cf6318]" />
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <div className="flex items-center gap-2">
                                                    <p className="font-medium text-white">
                                                        {quest.title}
                                                    </p>
                                                    {quest.completed && (
                                                        <CheckCircle2 className="h-4 w-4 text-green-400" />
                                                    )}
                                                </div>
                                                <div className="mt-2 space-y-1">
                                                    <Progress
                                                        value={progress}
                                                        className="h-1.5"
                                                    />
                                                    <p className="text-xs text-white/40">
                                                        {quest.progress}/
                                                        {quest.target} completed
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex shrink-0 items-center gap-2 rounded-full bg-[#cf6318]/20 px-3 py-1">
                                            <Zap className="h-3.5 w-3.5 text-[#cf6318]" />
                                            <span className="text-sm font-semibold text-[#cf6318]">
                                                +{quest.xp}
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </CardContent>
                </Card>

                {/* Achievements & Badges */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <Award className="h-5 w-5 text-[#cf6318]" />
                            <CardTitle className="text-white">
                                Achievements
                            </CardTitle>
                        </div>
                        <CardDescription className="text-white/60">
                            Unlock badges as you progress
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-5 gap-3">
                            {badges.map(badge => {
                                const Icon = badge.icon;
                                return (
                                    <div
                                        key={badge.id}
                                        className={`group relative flex flex-col items-center gap-2 rounded-xl p-3 transition-all ${
                                            badge.unlocked
                                                ? 'bg-gradient-to-br ' +
                                                  badge.color +
                                                  ' shadow-lg cursor-pointer hover:scale-110'
                                                : 'bg-white/5 opacity-40'
                                        }`}
                                        title={badge.name}
                                    >
                                        <Icon
                                            className={`h-6 w-6 ${badge.unlocked ? 'text-white' : 'text-white/30'}`}
                                        />
                                        {badge.unlocked && (
                                            <div className="absolute -right-1 -top-1 rounded-full bg-green-500 p-0.5">
                                                <CheckCircle2 className="h-3 w-3 text-white" />
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                        <p className="mt-4 text-center text-sm text-white/40">
                            {badges.filter(b => b.unlocked).length} of{' '}
                            {badges.length} unlocked
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Activity Timeline & Upcoming */}
            <div className="grid gap-6 lg:grid-cols-2">
                {/* Recent Activity Timeline */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-white">
                            Recent Activity
                        </CardTitle>
                        <CardDescription className="text-white/60">
                            Your latest achievements
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="relative space-y-4 before:absolute before:left-[15px] before:top-2 before:h-[calc(100%-16px)] before:w-0.5 before:bg-white/10">
                            {recentActivity.map(activity => {
                                const Icon = activity.icon;
                                return (
                                    <div
                                        key={activity.id}
                                        className="relative flex gap-4"
                                    >
                                        <div className="relative z-10 rounded-full bg-[#cf6318]/20 p-2">
                                            <Icon className="h-4 w-4 text-[#cf6318]" />
                                        </div>
                                        <div className="flex-1 pt-0.5">
                                            <p className="text-sm font-medium text-white">
                                                {activity.action}
                                            </p>
                                            {activity.company && (
                                                <p className="text-sm text-[#cf6318]">
                                                    {activity.company}
                                                </p>
                                            )}
                                            <p className="text-xs text-white/40">
                                                {activity.time}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </CardContent>
                </Card>

                {/* Upcoming Interviews */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div>
                                <CardTitle className="text-white">
                                    Upcoming Interviews
                                </CardTitle>
                                <CardDescription className="text-white/60">
                                    Prepare and ace them!
                                </CardDescription>
                            </div>
                            <Link href="/applied-jobs/calendar">
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="text-[#cf6318] hover:bg-[#cf6318]/10 hover:text-[#e67320]"
                                >
                                    View All
                                </Button>
                            </Link>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            {upcomingInterviews.length > 0 ? (
                                upcomingInterviews.map(interview => (
                                    <div
                                        key={interview.id}
                                        className="rounded-lg border border-white/10 bg-white/5 p-4"
                                    >
                                        <div className="flex items-start justify-between">
                                            <div className="min-w-0 flex-1">
                                                <p className="font-semibold text-white">
                                                    {interview.company}
                                                </p>
                                                <p className="text-sm text-white/60">
                                                    {interview.position}
                                                </p>
                                                <div className="mt-2 flex items-center gap-2 text-sm text-white/60">
                                                    <Clock className="h-4 w-4" />
                                                    <span>
                                                        {interview.time}
                                                    </span>
                                                </div>
                                            </div>
                                            <Badge className="shrink-0 bg-[#10b981]/20 text-[#10b981] border-[#10b981]/30">
                                                {getDaysUntil(interview.date)}
                                            </Badge>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="py-12 text-center">
                                    <Calendar className="mx-auto h-12 w-12 text-white/20" />
                                    <p className="mt-3 text-sm text-white/40">
                                        No upcoming interviews
                                    </p>
                                    <Link href="/applied-jobs/grid">
                                        <Button className="mt-4 bg-[#cf6318] text-white hover:bg-[#b55416]">
                                            <Plus className="mr-2 h-4 w-4" />
                                            Apply to Jobs
                                        </Button>
                                    </Link>
                                </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Quick Actions Footer */}
            <div className="flex flex-wrap items-center justify-center gap-3">
                <Link href="/applied-jobs/grid">
                    <Button className="bg-gradient-to-r from-[#cf6318] to-[#e67320] text-white hover:opacity-90">
                        <Plus className="mr-2 h-4 w-4" />
                        New Application
                    </Button>
                </Link>
                <Link href="/resume-builder">
                    <Button
                        variant="outline"
                        className="border-white/20 bg-white/5 text-white hover:bg-white/10"
                    >
                        <FileText className="mr-2 h-4 w-4" />
                        Update CV
                    </Button>
                </Link>
                <Link href="/applied-jobs/calendar">
                    <Button
                        variant="outline"
                        className="border-white/20 bg-white/5 text-white hover:bg-white/10"
                    >
                        <Calendar className="mr-2 h-4 w-4" />
                        View Calendar
                    </Button>
                </Link>
            </div>
        </div>
    );
}
