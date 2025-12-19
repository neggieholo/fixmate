"use client";

import React from "react";

interface HomeErrorProps {
  error: Error;
  reset?: () => void; // optional now
}

export default function HomeError({ error, reset }: HomeErrorProps) {
  const handleRetry = () => {
    if (reset) {
      reset(); // works if provided by error boundary
    } else {
      // fallback: reload the page
      window.location.reload();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-base-100 text-center p-4">
            <h1 className="text-2xl font-bold text-red-600 mb-2">Something went wrong!</h1>
            <p className="mb-4">{error.message}</p>
            <button
                onClick={handleRetry}
                className="btn btn-primary"
            >
                Try Again
            </button>
    </div>
  );
}
