'use server';

import { handleRequest } from '@/lib/server-request';

/**
 * User Profile Server Actions
 * Secure server-side API calls for user profile operations
 */

export interface UserProfile {
    id: string;
    email: string;
    name: string;
    role: string;
    avatar?: string;
    coverImage?: string;
    bio?: string;
    location?: string;
    phone?: string;
    website?: string;
    linkedin?: string;
    github?: string;
    createdAt: Date;
    updatedAt: Date;
}

// ============================================================================
// USER PROFILE
// ============================================================================

export async function getCurrentUser(): Promise<{
    success: boolean;
    data?: UserProfile;
    error?: string;
}> {
    const result = await handleRequest<UserProfile>(
        'GET',
        '/users/me',
        undefined,
        true,
    );

    if (result.error) {
        return {
            success: false,
            error: result.error.message,
        };
    }

    return {
        success: true,
        data: result.data,
    };
}

export async function updateUserProfile(
    userId: string,
    data: Partial<UserProfile>,
): Promise<{
    success: boolean;
    data?: UserProfile;
    error?: string;
}> {
    const result = await handleRequest<UserProfile>(
        'PATCH',
        `/users/${userId}`,
        data,
        true,
    );

    if (result.error) {
        return {
            success: false,
            error: result.error.message,
        };
    }

    return {
        success: true,
        data: result.data,
    };
}

// ============================================================================
// AVATAR & COVER IMAGE
// ============================================================================

export async function uploadAvatar(
    userId: string,
    file: File,
): Promise<{
    success: boolean;
    data?: { avatarUrl: string };
    error?: string;
}> {
    const formData = new FormData();
    formData.append('file', file);

    const result = await handleRequest<{ avatarUrl: string }>(
        'POST',
        `/users/${userId}/avatar`,
        formData,
        true,
    );

    if (result.error) {
        return {
            success: false,
            error: result.error.message,
        };
    }

    return {
        success: true,
        data: result.data,
    };
}

export async function uploadCoverImage(
    userId: string,
    file: File,
): Promise<{
    success: boolean;
    data?: { coverUrl: string };
    error?: string;
}> {
    const formData = new FormData();
    formData.append('file', file);

    const result = await handleRequest<{ coverUrl: string }>(
        'POST',
        `/users/${userId}/cover`,
        formData,
        true,
    );

    if (result.error) {
        return {
            success: false,
            error: result.error.message,
        };
    }

    return {
        success: true,
        data: result.data,
    };
}

// ============================================================================
// CV UPLOAD & PARSING
// ============================================================================

export interface UpdateUserProfileData {
    name?: string;
    phone?: string;
    gender?: 'MALE' | 'FEMALE' | 'OTHER' | 'PREFER_NOT_TO_SAY';
    birthDate?: string;
    timezone?: string;
    preferredLanguage?: string;
    address?: string;
    city?: string;
    state?: string;
    country?: string;
    postalCode?: string;
    profileImage?: string;
    bannerImage?: string;
    bio?: string;
    headline?: string;
    currentPosition?: string;
    currentCompany?: string;
    industry?: string;
    experienceLevel?: 'ENTRY' | 'JUNIOR' | 'MID' | 'SENIOR' | 'LEAD' | 'EXECUTIVE';
    yearsExperience?: number;
    professionalSummary?: string;
    desiredSalaryMin?: number;
    desiredSalaryMax?: number;
    salaryCurrency?: string;
    theme?: 'LIGHT' | 'DARK' | 'SYSTEM';
    profileVisibility?: 'PUBLIC' | 'PRIVATE' | 'CONNECTIONS_ONLY';
    showEmail?: boolean;
    showPhone?: boolean;
    allowMessages?: boolean;
}

export async function uploadAndParseCV(file: File): Promise<{
    success: boolean;
    data?: {
        id: string;
        email: string;
        name: string;
        cvParsed: any;
    };
    parsedCV?: any;
    message?: string;
    error?: string;
}> {
    const formData = new FormData();
    formData.append('cv', file);

    const result = await handleRequest<{
        success: boolean;
        message: string;
        data: {
            id: string;
            email: string;
            name: string;
            cvParsed: any;
        };
        parsedCV: any;
    }>('POST', '/users/me/cv/upload', formData, true, true);

    if (result.error) {
        return {
            success: false,
            error: result.error.message,
        };
    }

    return {
        success: true,
        data: result.data?.data,
        parsedCV: result.data?.parsedCV,
        message: result.data?.message,
    };
}

export async function updateUserProfileComprehensive(
    data: UpdateUserProfileData,
): Promise<{
    success: boolean;
    data?: any;
    error?: string;
}> {
    const result = await handleRequest<any>(
        'PATCH',
        '/users/me/profile',
        data,
        true,
    );

    if (result.error) {
        return {
            success: false,
            error: result.error.message,
        };
    }

    return {
        success: true,
        data: result.data,
    };
}

// ============================================================================
// USER RESOURCES (Skills, Experience, Education, etc.)
// ============================================================================

export async function getUserSkills(userId: string): Promise<{
    success: boolean;
    data?: any[];
    error?: string;
}> {
    const result = await handleRequest<any[]>(
        'GET',
        `/users/${userId}/skills`,
        undefined,
        true,
    );

    if (result.error) {
        return {
            success: false,
            error: result.error.message,
        };
    }

    return {
        success: true,
        data: result.data,
    };
}

export async function createUserSkill(data: any): Promise<{
    success: boolean;
    data?: any;
    error?: string;
}> {
    const result = await handleRequest<any>('POST', '/skills', data, true);

    if (result.error) {
        return {
            success: false,
            error: result.error.message,
        };
    }

    return {
        success: true,
        data: result.data,
    };
}

export async function updateUserSkill(
    id: string,
    data: any,
): Promise<{
    success: boolean;
    data?: any;
    error?: string;
}> {
    const result = await handleRequest<any>(
        'PATCH',
        `/skills/${id}`,
        data,
        true,
    );

    if (result.error) {
        return {
            success: false,
            error: result.error.message,
        };
    }

    return {
        success: true,
        data: result.data,
    };
}

export async function deleteUserSkill(id: string): Promise<{
    success: boolean;
    error?: string;
}> {
    const result = await handleRequest(
        'DELETE',
        `/skills/${id}`,
        undefined,
        true,
    );

    if (result.error) {
        return {
            success: false,
            error: result.error.message,
        };
    }

    return {
        success: true,
    };
}

// ============================================================================
// GENERIC RESOURCE OPERATIONS
// ============================================================================

export async function getUserResource(
    userId: string,
    resource:
        | 'experience'
        | 'education'
        | 'certifications'
        | 'projects'
        | 'languages',
): Promise<{
    success: boolean;
    data?: any[];
    error?: string;
}> {
    const result = await handleRequest<any[]>(
        'GET',
        `/users/${userId}/${resource}`,
        undefined,
        true,
    );

    if (result.error) {
        return {
            success: false,
            error: result.error.message,
        };
    }

    return {
        success: true,
        data: result.data,
    };
}

export async function createResource(
    resource: string,
    data: any,
): Promise<{
    success: boolean;
    data?: any;
    error?: string;
}> {
    const result = await handleRequest<any>('POST', `/${resource}`, data, true);

    if (result.error) {
        return {
            success: false,
            error: result.error.message,
        };
    }

    return {
        success: true,
        data: result.data,
    };
}

export async function updateResource(
    resource: string,
    id: string,
    data: any,
): Promise<{
    success: boolean;
    data?: any;
    error?: string;
}> {
    const result = await handleRequest<any>(
        'PATCH',
        `/${resource}/${id}`,
        data,
        true,
    );

    if (result.error) {
        return {
            success: false,
            error: result.error.message,
        };
    }

    return {
        success: true,
        data: result.data,
    };
}

export async function deleteResource(
    resource: string,
    id: string,
): Promise<{
    success: boolean;
    error?: string;
}> {
    const result = await handleRequest(
        'DELETE',
        `/${resource}/${id}`,
        undefined,
        true,
    );

    if (result.error) {
        return {
            success: false,
            error: result.error.message,
        };
    }

    return {
        success: true,
    };
}
