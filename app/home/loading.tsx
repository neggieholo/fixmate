// app/loading.tsx
"use client";

import { Loader2 } from "lucide-react";

export default function Loading() {
    return (
        <div className="flex h-screen items-center justify-center bg-base-200">
            <div className="flex flex-col items-center space-y-4">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
                <p className="text-sm text-gray-600">Loading, please wait...</p>
            </div>
        </div>
    );
}
