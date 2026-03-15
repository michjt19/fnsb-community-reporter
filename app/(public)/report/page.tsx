import { Suspense } from 'react';
import ReportForm from '@/components/report/ReportForm';

export default function ReportPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading...</div>}>
      <ReportForm />
    </Suspense>
  );
}
