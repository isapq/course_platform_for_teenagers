'use client';

import { generateCertificate } from '@/services/reports';

export function useGenerateCertificate() {
  const handleGenerateCertificate = async (userId: string) => {
    await generateCertificate(userId);
  };

  return { handleGenerateCertificate };
}