'use client';

import { useState } from 'react';
import InterviewSteps from '@/components/interview/InterviewSteps';
import { useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';

export default function InterviewSetupPage() {
    const router = useRouter();
    const [jobTitle, setJobTitle] = useState('');
    const [description, setDescription] = useState('');
    const [duration, setDuration] = useState('30');
    const [questions, setQuestions] = useState('5');
    const [difficulty, setDifficulty] = useState('medium');
    const [category, setCategory] = useState('technical');
    const [focusAreas, setFocusAreas] = useState('');
    const [mode, setMode] = useState<'text' | 'avatar'>('text');

    function startInterview() {
        router.push('/interview/session');
    }

    return (
        <div className="min-h-screen p-8">
            <div className="max-w-4xl mx-auto">
                {/* Steps header */}
                <InterviewSteps active={1} />

                {/* Card */}
                <div className="p-6 bg-background/40 border border-white/10 rounded-xl shadow-md">
                    <h2 className="text-2xl text-white font-semibold mb-2">
                        Setup Interview
                    </h2>
                    <p className="text-sm text-gray-400 mb-6">
                        Configure your AI interview session
                    </p>

                    <div className="space-y-4">
                        <div>
                            <label className="text-sm text-gray-300 mb-2 block">
                                Job Title / Position
                            </label>
                            <Input
                                className="bg-transparent"
                                placeholder="e.g. Senior Software Engineer"
                                value={jobTitle}
                                onChange={e => setJobTitle(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="text-sm text-gray-300 mb-2 block">
                                Interview Description
                            </label>
                            <Textarea
                                className="bg-transparent"
                                placeholder="Describe the role, key responsibilities, and what you're looking for in a candidate..."
                                value={description}
                                onChange={e => setDescription(e.target.value)}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-sm text-gray-300 mb-2 block">
                                    Interview Duration
                                </label>
                                <Select
                                    value={duration}
                                    onValueChange={setDuration}
                                >
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Select duration" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="15">
                                            15 minutes
                                        </SelectItem>
                                        <SelectItem value="30">
                                            30 minutes
                                        </SelectItem>
                                        <SelectItem value="45">
                                            45 minutes
                                        </SelectItem>
                                        <SelectItem value="60">
                                            60 minutes
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div>
                                <label className="text-sm text-gray-300 mb-2 block">
                                    Number of Questions
                                </label>
                                <Select
                                    value={questions}
                                    onValueChange={setQuestions}
                                >
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Select number" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="3">
                                            3 questions
                                        </SelectItem>
                                        <SelectItem value="5">
                                            5 questions
                                        </SelectItem>
                                        <SelectItem value="7">
                                            7 questions
                                        </SelectItem>
                                        <SelectItem value="10">
                                            10 questions
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div>
                                <label className="text-sm text-gray-300 mb-2 block">
                                    Difficulty Level
                                </label>
                                <Select
                                    value={difficulty}
                                    onValueChange={setDifficulty}
                                >
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Select difficulty" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="easy">
                                            Easy
                                        </SelectItem>
                                        <SelectItem value="medium">
                                            Medium
                                        </SelectItem>
                                        <SelectItem value="hard">
                                            Hard
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div>
                                <label className="text-sm text-gray-300 mb-2 block">
                                    Category
                                </label>
                                <Select
                                    value={category}
                                    onValueChange={setCategory}
                                >
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Select category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="technical">
                                            Technical
                                        </SelectItem>
                                        <SelectItem value="behavioral">
                                            Behavioral
                                        </SelectItem>
                                        <SelectItem value="management">
                                            Management
                                        </SelectItem>
                                        <SelectItem value="design">
                                            Design
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div>
                            <label className="text-sm text-gray-300 mb-2 block">
                                Focus Areas (Optional)
                            </label>
                            <Input
                                className="bg-transparent"
                                placeholder="e.g. React, System Design, Leadership"
                                value={focusAreas}
                                onChange={e => setFocusAreas(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="text-sm text-gray-300 mb-2 block">
                                Interview Mode
                            </label>
                            <div className="grid grid-cols-2 gap-4">
                                <div
                                    role="button"
                                    onClick={() => setMode('text')}
                                    className={`p-4 border rounded-lg cursor-pointer ${mode === 'text' ? 'border-accent bg-accent/10' : 'border-white/10'}`}
                                >
                                    <div className="text-sm font-semibold text-white">
                                        Text Questions
                                    </div>
                                    <div className="text-xs text-gray-400 mt-2">
                                        Read questions at your own pace
                                    </div>
                                </div>

                                <div
                                    role="button"
                                    onClick={() => setMode('avatar')}
                                    className={`p-4 border rounded-lg cursor-pointer ${mode === 'avatar' ? 'border-accent bg-accent/10' : 'border-white/10'}`}
                                >
                                    <div className="text-sm font-semibold text-white">
                                        AI Avatar
                                    </div>
                                    <div className="text-xs text-gray-400 mt-2">
                                        Interactive avatar asks questions
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <Button
                                onClick={startInterview}
                                className="mt-4"
                                size="lg"
                            >
                                Start Interview
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
