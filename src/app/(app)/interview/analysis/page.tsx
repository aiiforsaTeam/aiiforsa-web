'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import InterviewSteps from '@/components/interview/InterviewSteps';
import { Brain, Check, LayoutDashboard } from 'lucide-react';

export default function InterviewAnalysisPage() {
    const steps = [
        'Transcribing responses...',
        'Analyzing content and context...',
        'Evaluating performance metrics...',
        'Generating feedback...',
    ];

    const router = useRouter();

    useEffect(() => {
        const t = window.setTimeout(
            () => router.push('/interview/results?view=per-question'),
            5000,
        );
        return () => clearTimeout(t);
    }, [router]);

    return (
        <div className="min-h-screen p-8">
            <div className="max-w-4xl mx-auto">
                <InterviewSteps active={3} />

                <div className="mt-6 p-8 bg-background/40 border border-white/10 rounded-xl shadow-md">
                    <div className="max-w-2xl mx-auto text-center">
                        <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mx-auto mb-6">
                            <Brain className="text-white" />
                        </div>

                        <h3 className="text-lg text-white font-semibold mb-2">
                            AI is analyzing your responses...
                        </h3>
                        <p className="text-sm text-gray-300 mb-6">
                            Please wait while we evaluate your interview
                            performance
                        </p>

                        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden mb-6">
                            <div
                                className="h-2 bg-accent"
                                style={{
                                    width: '40%',
                                }}
                            />
                        </div>

                        <div className="space-y-3 text-left">
                            {steps.map((s, i) => {
                                const isActive = i === 1;
                                let Icon = Check;
                                if (i === 1) Icon = Brain;
                                if (i === 2) Icon = LayoutDashboard;

                                return (
                                    <div
                                        key={s}
                                        className={
                                            isActive
                                                ? 'py-3 px-4 rounded-md bg-accent/10 border border-accent/30 text-accent flex items-center gap-3'
                                                : 'py-3 px-4 rounded-md bg-white/5 text-gray-300 flex items-center gap-3'
                                        }
                                    >
                                        <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center">
                                            <Icon className="w-4 h-4" />
                                        </div>
                                        <div>{s}</div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
// (redirect handled in component)
