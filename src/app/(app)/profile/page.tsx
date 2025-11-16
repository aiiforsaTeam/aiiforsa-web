'use client';

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProfileHeader } from './components/ProfileHeader';
import { ProjectsSection } from './components/ProjectsSection';
import { ProfileEditForm } from '@/components/profile/ProfileEditForm';
import { getCurrentUser } from '@/actions/user-actions';
import { Button } from '@/components/ui/button';
import { Edit, X } from 'lucide-react';
import { useEffect } from 'react';

export default function ProfilePage() {
    const [isEditing, setIsEditing] = useState(false);
    const [userData, setUserData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadUserData = async () => {
            try {
                const result = await getCurrentUser();
                if (result.success) {
                    setUserData(result.data);
                }
            } catch (error) {
                console.error('Failed to load user data:', error);
            } finally {
                setLoading(false);
            }
        };

        loadUserData();
    }, []);

    const handleEditSuccess = () => {
        setIsEditing(false);
        // Refresh user data
        window.location.reload();
    };

    if (loading) {
        return (
            <div className="py-8 space-y-8 max-w-7xl mx-auto">
                <div className="flex items-center justify-center min-h-[400px]">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                        <p className="text-muted-foreground">Loading profile...</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="py-8 space-y-8 max-w-7xl mx-auto">
            {/* Profile Header with integrated stats */}
            <ProfileHeader />

            {/* Edit Mode Toggle */}
            <div className="flex justify-end">
                <Button
                    onClick={() => setIsEditing(!isEditing)}
                    variant={isEditing ? "outline" : "default"}
                    className="flex items-center gap-2"
                >
                    {isEditing ? (
                        <>
                            <X className="w-4 h-4" />
                            Cancel Edit
                        </>
                    ) : (
                        <>
                            <Edit className="w-4 h-4" />
                            Edit Profile
                        </>
                    )}
                </Button>
            </div>

            {isEditing ? (
                /* Edit Mode */
                <div className="max-w-4xl mx-auto">
                    <ProfileEditForm
                        initialData={userData}
                        onSuccess={handleEditSuccess}
                    />
                </div>
            ) : (
                /* View Mode */
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Column - About & Skills */}
                    <div className="lg:col-span-1">
                        <AboutSection />
                    </div>

                    {/* Right Column - Experience & Projects */}
                    <div className="lg:col-span-2 space-y-6">
                        <ExperienceSection />
                        <ProjectsSection />
                    </div>
                </div>
            )}
        </div>
    );
}
