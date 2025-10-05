"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Suspense } from 'react';
import PageWrapper from "../../../../components/PageWrapper";

function AndroidAppInner() {
  const router = useRouter();

  useEffect(() => {
    window.location.href =
      "https://play.google.com/store/apps/details?id=com.lumionix.komet";
  }, []);

  return null;
}

export default function AndroidApp() {
  return (
    <PageWrapper>
      <Suspense fallback={<div>Loading...</div>}>
        <AndroidAppInner />
      </Suspense>
    </PageWrapper>
  );
}
