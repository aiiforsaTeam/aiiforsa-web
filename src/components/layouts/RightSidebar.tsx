'use client';

import { Button } from '@/components/ui/button';
import { useLogout } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';
import { useUIStore } from '@/stores/ui.store';
import {
    ChevronLeft,
    ChevronRight,
    Crown,
    Flame,
    LogOut,
    Trophy,
    Users,
} from 'lucide-react';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { useState } from 'react';

export function RightSidebar() {
    const { data: session } = useSession();
    const logoutMutation = useLogout();
    const { isSidebarOpen, toggleSidebar } = useUIStore();
    const isExpanded = isSidebarOpen;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [activeTab, setActiveTab] = useState<'friends'>('friends');

    // Mock gamification data - replace with real data from API
    const userLevel = 7;
    const currentXP = 840;
    const nextLevelXP = 1000;
    const xpProgress = (currentXP / nextLevelXP) * 100;
    const streak = 7;
    const rank = 'Diamond';
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const rankProgress = 65;

    // Mock network/friends data
    const friends = [
        {
            id: '1',
            name: 'Sarah Chen',
            avatar: 'SC',
            status: 'online',
            level: 8,
            activity: 'Applied to 3 jobs',
        },
        {
            id: '2',
            name: 'Mike Johnson',
            avatar: 'MJ',
            status: 'offline',
            level: 6,
            activity: 'Got an interview!',
        },
        {
            id: '3',
            name: 'Emma Davis',
            avatar: 'ED',
            status: 'online',
            level: 9,
            activity: 'Updated resume',
        },
    ];

    // Calculate online friends
    const onlineFriends = friends.filter(f => f.status === 'online').length;

    return (
        <>
            {isExpanded && (
                <div
                    className="fixed inset-0 bg-black/70 z-30 backdrop-blur-sm"
                    onClick={toggleSidebar}
                />
            )}
            <aside
                className={cn(
                    'hidden lg:flex lg:flex-col border-l border-white/10 bg-[#0a0a0a]/50 backdrop-blur-sm transition-all duration-300 group',
                    isExpanded
                        ? 'lg:w-80 xl:w-96'
                        : 'lg:w-16 cursor-pointer hover:bg-white/5',
                )}
                style={{
                    position: 'fixed',
                    top: '48px', // Height of the new compact header (h-12)
                    right: 0,
                    bottom: 0,
                    zIndex: 40,
                }}
                onClick={() => !isExpanded && toggleSidebar()}
            >
                {/* Collapse/Expand Button */}
                {isExpanded && (
                    <button
                        onClick={e => {
                            e.stopPropagation();
                            toggleSidebar();
                        }}
                        className="absolute top-4 -left-3 z-20 w-6 h-6 rounded-full bg-[#cf6318] hover:bg-[#e67320] border border-white/20 flex items-center justify-center shadow-lg transition-colors"
                    >
                        <ChevronRight className="w-3.5 h-3.5 text-white" />
                    </button>
                )}

                {/* Collapsed State - Vertical Icons */}
                {!isExpanded && (
                    <div className="flex-1 flex flex-col items-center py-6 space-y-6">
                        {/* Profile with XP Ring */}
                        <div className="relative">
                            <svg className="w-[48px] h-[48px] -rotate-90">
                                <circle
                                    cx="24"
                                    cy="24"
                                    r="21"
                                    fill="none"
                                    stroke="rgba(255,255,255,0.1)"
                                    strokeWidth="2"
                                />
                                <circle
                                    cx="24"
                                    cy="24"
                                    r="21"
                                    fill="none"
                                    stroke="url(#gradientCollapsed)"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeDasharray={`${2 * Math.PI * 21}`}
                                    strokeDashoffset={`${2 * Math.PI * 21 * (1 - xpProgress / 100)}`}
                                    className="transition-all duration-500"
                                />
                                <defs>
                                    <linearGradient
                                        id="gradientCollapsed"
                                        x1="0%"
                                        y1="0%"
                                        x2="100%"
                                        y2="100%"
                                    >
                                        <stop offset="0%" stopColor="#cf6318" />
                                        <stop
                                            offset="100%"
                                            stopColor="#e67320"
                                        />
                                    </linearGradient>
                                </defs>
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-[38px] h-[38px] rounded-full bg-gradient-to-br from-[#cf6318] to-[#b55416] flex items-center justify-center text-sm font-bold text-white shadow-lg">
                                    {session?.user?.name?.charAt(0) || 'U'}
                                </div>
                            </div>
                            <div className="absolute -bottom-1 -right-1 flex items-center justify-center w-5 h-5 rounded-full bg-gradient-to-br from-[#cf6318] to-[#e67320] border-2 border-[#0a0a0a] shadow-lg">
                                <span className="text-[8px] font-black text-white">
                                    {userLevel}
                                </span>
                            </div>
                        </div>

                        <div className="flex flex-col items-center gap-4 opacity-60 group-hover:opacity-100 transition-opacity">
                            <div className="relative group/icon">
                                <Trophy className="w-5 h-5 text-[#cf6318]" />
                                <div className="absolute -top-1 -right-1 flex items-center justify-center w-4 h-4 rounded-full bg-red-500 border border-white text-[8px] font-bold text-white">
                                    12
                                </div>
                            </div>
                            <div className="relative group/icon">
                                <Flame className="w-5 h-5 text-orange-400" />
                                <div className="absolute -top-1 -right-1 flex items-center justify-center w-4 h-4 rounded-full bg-orange-500 border border-white text-[8px] font-bold text-white">
                                    {streak}
                                </div>
                            </div>
                            <div className="relative group/icon">
                                <Users className="w-5 h-5 text-[#cf6318]" />
                                <div className="absolute -top-1 -right-1 flex items-center justify-center w-4 h-4 rounded-full bg-green-500 border border-white text-[8px] font-bold text-white">
                                    {onlineFriends}
                                </div>
                            </div>
                        </div>
                        <div className="mt-auto">
                            <ChevronLeft className="w-5 h-5 text-white/40 animate-pulse" />
                        </div>
                    </div>
                )}

                {/* Expanded State - Full Content */}
                {isExpanded && (
                    <>
                        <div
                            className="flex-1 overflow-y-auto p-6 space-y-6 [&::-webkit-scrollbar]:hidden"
                            style={{
                                scrollbarWidth: 'none',
                                msOverflowStyle: 'none',
                            }}
                        >
                            {/* Enhanced User Profile Card */}
                            <Link href="/profile" className="block">
                                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#cf6318]/20 via-[#0a0a0a] to-[#e67320]/20 border border-[#cf6318]/30 p-5 backdrop-blur-xl cursor-pointer hover:border-[#cf6318]/50 transition-all duration-300 hover:scale-[1.02] group/card">
                                    {/* Animated Background Pattern */}
                                    <div className="absolute inset-0 opacity-10 group-hover/card:opacity-20 transition-opacity">
                                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(207,99,24,0.3),transparent_50%)]" />
                                    </div>

                                    <div className="relative space-y-4">
                                        {/* Profile Header */}
                                        <div className="flex items-start gap-4">
                                            {/* Profile Picture with Enhanced XP Ring */}
                                            <div className="relative flex-shrink-0 group/profile">
                                                {/* Outer Glow */}
                                                <div className="absolute inset-0 bg-gradient-to-br from-[#cf6318] to-[#e67320] rounded-full blur-xl opacity-40 group-hover/profile:opacity-60 transition-opacity" />

                                                {/* XP Progress Ring */}
                                                <svg className="relative w-[72px] h-[72px] -rotate-90 drop-shadow-2xl">
                                                    {/* Background ring */}
                                                    <circle
                                                        cx="36"
                                                        cy="36"
                                                        r="33"
                                                        fill="none"
                                                        stroke="rgba(255,255,255,0.08)"
                                                        strokeWidth="4"
                                                    />
                                                    {/* Progress ring with animation */}
                                                    <circle
                                                        cx="36"
                                                        cy="36"
                                                        r="33"
                                                        fill="none"
                                                        stroke="url(#gradient)"
                                                        strokeWidth="4"
                                                        strokeLinecap="round"
                                                        strokeDasharray={`${2 * Math.PI * 33}`}
                                                        strokeDashoffset={`${2 * Math.PI * 33 * (1 - xpProgress / 100)}`}
                                                        className="transition-all duration-700 ease-out"
                                                        style={{
                                                            filter: 'drop-shadow(0 0 8px rgba(207, 99, 24, 0.6))',
                                                        }}
                                                    />
                                                    <defs>
                                                        <linearGradient
                                                            id="gradient"
                                                            x1="0%"
                                                            y1="0%"
                                                            x2="100%"
                                                            y2="100%"
                                                        >
                                                            <stop
                                                                offset="0%"
                                                                stopColor="#cf6318"
                                                            />
                                                            <stop
                                                                offset="50%"
                                                                stopColor="#e67320"
                                                            />
                                                            <stop
                                                                offset="100%"
                                                                stopColor="#ff8c42"
                                                            />
                                                        </linearGradient>
                                                    </defs>
                                                </svg>

                                                {/* Profile Picture */}
                                                <div className="absolute inset-0 flex items-center justify-center">
                                                    <div className="w-[60px] h-[60px] rounded-full bg-gradient-to-br from-[#cf6318] via-[#e67320] to-[#ff8c42] flex items-center justify-center text-2xl font-black text-white shadow-2xl ring-2 ring-white/20 group-hover/profile:scale-110 transition-transform duration-300">
                                                        {session?.user?.name?.charAt(
                                                            0,
                                                        ) || 'U'}
                                                    </div>
                                                </div>

                                                {/* Level Badge - Enhanced */}
                                                <div className="absolute -bottom-1 -right-1 flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-[#cf6318] via-[#e67320] to-[#ff8c42] border-[3px] border-[#0a0a0a] shadow-2xl group-hover/profile:scale-110 transition-transform duration-300">
                                                    <span className="text-xs font-black text-white drop-shadow-lg">
                                                        {userLevel}
                                                    </span>
                                                </div>

                                                {/* Online Status - Pulsing */}
                                                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-[3px] border-[#0a0a0a] shadow-lg">
                                                    <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75" />
                                                </div>
                                            </div>

                                            {/* User Info */}
                                            <div className="flex-1 min-w-0 space-y-1">
                                                <h3 className="font-bold text-lg text-white truncate drop-shadow-lg">
                                                    {session?.user?.name ||
                                                        'User'}
                                                </h3>
                                                <p className="text-xs text-white/60 truncate">
                                                    {session?.user?.email}
                                                </p>

                                                {/* Rank Badge */}
                                                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30">
                                                    <Crown className="w-3 h-3 text-purple-400" />
                                                    <span className="text-xs font-bold text-purple-300">
                                                        {rank}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Streak Badge - Enhanced */}
                                            <div className="absolute top-0 right-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-br from-orange-500 via-orange-600 to-red-500 shadow-lg border border-orange-400/50">
                                                <Flame className="w-4 h-4 text-white drop-shadow-lg animate-pulse" />
                                                <span className="text-sm font-black text-white drop-shadow-lg">
                                                    {streak}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>

                            {/* Tab Navigation */}

                            {/* Friends Tab */}
                            {activeTab === 'friends' && (
                                <div className="space-y-3 animate-in fade-in duration-300">
                                    <div className="flex items-center justify-between">
                                        <h4 className="text-sm font-bold text-white/90 flex items-center gap-2">
                                            <div className="w-1 h-4 bg-gradient-to-b from-[#cf6318] to-[#e67320] rounded-full" />
                                            Network ({friends.length})
                                        </h4>
                                        <Link
                                            href="/network"
                                            className="text-xs font-semibold text-[#cf6318] hover:text-[#e67320] transition-colors"
                                        >
                                            See All →
                                        </Link>
                                    </div>

                                    <div className="space-y-2">
                                        {friends.map(friend => (
                                            <div
                                                key={friend.id}
                                                className="group/friend relative overflow-hidden rounded-xl bg-white/5 border border-white/10 p-3 hover:bg-white/10 hover:border-[#cf6318]/50 transition-all duration-300 cursor-pointer hover:scale-[1.02]"
                                            >
                                                {/* Hover Gradient */}
                                                <div className="absolute inset-0 bg-gradient-to-r from-[#cf6318]/0 via-[#cf6318]/10 to-[#cf6318]/0 opacity-0 group-hover/friend:opacity-100 transition-opacity" />

                                                <div className="relative flex items-center gap-3">
                                                    <div className="relative">
                                                        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#cf6318] to-[#b55416] flex items-center justify-center text-sm font-bold text-white shadow-lg group-hover/friend:scale-110 transition-transform duration-300">
                                                            {friend.avatar}
                                                        </div>
                                                        <div
                                                            className={cn(
                                                                'absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-[#0a0a0a]',
                                                                friend.status ===
                                                                    'online'
                                                                    ? 'bg-green-500'
                                                                    : 'bg-white/20',
                                                            )}
                                                        >
                                                            {friend.status ===
                                                                'online' && (
                                                                <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75" />
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-sm font-bold text-white truncate group-hover/friend:text-[#cf6318] transition-colors">
                                                            {friend.name}
                                                        </p>
                                                        <p className="text-xs text-white/60 truncate">
                                                            {friend.activity}
                                                        </p>
                                                        <div className="flex items-center gap-1 mt-0.5">
                                                            <div className="px-1.5 py-0.5 bg-[#cf6318]/20 rounded text-[10px] font-bold text-[#cf6318]">
                                                                LVL{' '}
                                                                {friend.level}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <ChevronRight className="w-4 h-4 text-white/40 group-hover/friend:text-[#cf6318] group-hover/friend:translate-x-1 transition-all" />
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <Button className="w-full bg-gradient-to-r from-[#cf6318] to-[#e67320] hover:from-[#e67320] hover:to-[#ff8c42] text-white font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                                        <Users className="w-4 h-4 mr-2" />
                                        Find Friends
                                    </Button>
                                </div>
                            )}
                        </div>

                        {/* Enhanced Logout Button */}
                        <div className="border-t border-white/10 p-4 bg-[#0a0a0a]/80 backdrop-blur-sm">
                            <Button
                                onClick={e => {
                                    e.stopPropagation();
                                    logoutMutation.mutate();
                                }}
                                disabled={logoutMutation.isPending}
                                className="w-full bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 hover:border-red-500/50 text-red-400 hover:text-red-300 font-bold shadow-lg hover:shadow-red-500/20 hover:scale-105 transition-all duration-300"
                            >
                                <LogOut className="w-4 h-4 mr-2" />
                                {logoutMutation.isPending
                                    ? 'Logging out...'
                                    : 'Logout'}
                            </Button>
                        </div>
                    </>
                )}
            </aside>
        </>
    );
}
