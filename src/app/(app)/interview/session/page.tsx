'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Camera, Mic, Volume2 } from 'lucide-react';
import InterviewSteps from '@/components/interview/InterviewSteps';

export default function InterviewSessionPage() {
    const router = useRouter();
    const [current, setCurrent] = useState(1);
    const total = 5;

    const progress = useMemo(
        () => Math.round((current / total) * 100),
        [current, total],
    );

    function onNext() {
        if (current < total) setCurrent(c => c + 1);
        else router.push('/interview/analysis');
    }

    function onEnd() {
        // return to interview list / dashboard
        router.push('/');
    }

    return (
        <div className="min-h-screen p-8">
            <div className="max-w-6xl mx-auto">
                {/* Steps header */}
                <InterviewSteps active={2} showTime time="24:35" />

                <div className="mb-4">
                    <div className="flex items-center justify-between text-sm text-gray-300 mb-2">
                        <div>Interview in Progress</div>
                        <div>
                            Question {current} of {total}
                        </div>
                    </div>

                    <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                        <div
                            className="h-2 bg-accent"
                            style={{
                                width: `${progress}%`,
                            }}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-12 gap-6 mt-6">
                    {/* Camera / Audio panel */}
                    <div className="col-span-4">
                        <div className="p-4 bg-background/40 border border-white/10 rounded-lg">
                            <h3 className="text-sm text-gray-300 mb-3">
                                Your Camera
                            </h3>

                            <div className="w-full h-56 bg-[#0f1724] rounded-md flex items-center justify-center text-gray-600">
                                <Camera className="size-8 opacity-40" />
                            </div>

                            <div className="flex items-center justify-between mt-4">
                                <div className="flex items-center gap-3">
                                    <button className="p-2 rounded-full bg-white/5">
                                        <Mic className="size-5" />
                                    </button>
                                    <button className="p-2 rounded-full bg-white/5">
                                        <Camera className="size-5" />
                                    </button>
                                </div>

                                <div className="flex items-center gap-2">
                                    <Volume2 className="size-5 text-gray-400" />
                                    <input
                                        type="range"
                                        min={0}
                                        max={100}
                                        defaultValue={50}
                                        className="w-24"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Question panel */}
                    <div className="col-span-8">
                        <div className="p-6 bg-background/40 border border-white/10 rounded-lg">
                            <div className="mb-3 inline-flex items-center gap-2 px-3 py-1 rounded-md bg-accent/5 text-accent text-sm">
                                Question {current}
                            </div>
                            <h2 className="text-xl text-white font-semibold mb-2">
                                Current Question
                            </h2>
                            <p className="text-gray-300 mb-6">
                                Tell me about a challenging project you worked
                                on and how you overcame the obstacles.
                            </p>

                            <div className="mb-6 p-4 border rounded-md border-accent/20 bg-accent/5">
                                <h4 className="text-sm text-accent font-medium mb-2">
                                    Tips:
                                </h4>
                                <ul className="text-sm text-gray-300 list-disc list-inside space-y-1">
                                    <li>Speak clearly and take your time</li>
                                    <li>
                                        Provide specific examples when possible
                                    </li>
                                    <li>
                                        Structure your answer with a clear
                                        beginning, middle, and end
                                    </li>
                                </ul>
                            </div>

                            <div className="flex items-center justify-between">
                                <div>
                                    <Button
                                        variant="destructive"
                                        onClick={onEnd}
                                    >
                                        End Session
                                    </Button>
                                </div>

                                <div>
                                    <Button
                                        onClick={onNext}
                                        className="ml-4 bg-accent"
                                    >
                                        Next Question
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
