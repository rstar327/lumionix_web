"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Suspense } from 'react';
import PageWrapper from "../../../../components/PageWrapper";

function UserGuideInner() {
  const router = useRouter();

  useEffect(() => {
    window.location.href = "https://docs.lumionix.com/";
  }, []);

  return null;
}

export default function UserGuide() {
  return (
    <PageWrapper>
      <Suspense fallback={<div>Loading...</div>}>
        <UserGuideInner />
      </Suspense>
    </PageWrapper>
  );
}
