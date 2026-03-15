import * as React from 'react';

interface Props {
  referenceNumber: string;
  newStatus: string;
  adminNote?: string;
  submitterName: string;
}

const STATUS_LABELS: Record<string, string> = {
  submitted: 'Submitted',
  in_progress: 'In Progress',
  resolved: 'Resolved',
};

const STATUS_COLORS: Record<string, string> = {
  submitted: '#6B7280',
  in_progress: '#D97706',
  resolved: '#059669',
};

export function StatusUpdate({ referenceNumber, newStatus, adminNote, submitterName }: Props) {
  const trackUrl = `${process.env.NEXT_PUBLIC_SITE_URL ?? 'https://fnsb-community-reporter.vercel.app'}/track/${referenceNumber}`;
  const label = STATUS_LABELS[newStatus] ?? newStatus;
  const color = STATUS_COLORS[newStatus] ?? '#1B3A6B';

  return (
    <html>
      <body style={{ fontFamily: 'Arial, sans-serif', color: '#1a1a1a', maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
        <div style={{ backgroundColor: '#1B3A6B', color: '#fff', padding: '16px 20px', borderRadius: '6px 6px 0 0' }}>
          <h1 style={{ margin: 0, fontSize: '18px' }}>Status Update on Your Report</h1>
          <p style={{ margin: '4px 0 0', fontSize: '13px', opacity: 0.8 }}>Fairbanks North Star Borough</p>
        </div>

        <div style={{ border: '1px solid #e0e0e0', borderTop: 'none', padding: '24px', borderRadius: '0 0 6px 6px' }}>
          <p style={{ fontSize: '15px' }}>Hello {submitterName},</p>
          <p style={{ fontSize: '14px', lineHeight: '1.6' }}>
            There is an update on your community issue report <strong>{referenceNumber}</strong>.
          </p>

          <div style={{ margin: '20px 0' }}>
            <p style={{ fontSize: '12px', color: '#666', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>New Status</p>
            <span style={{ background: color, color: '#fff', padding: '4px 12px', borderRadius: '12px', fontSize: '13px', fontWeight: 'bold' }}>
              {label}
            </span>
          </div>

          {adminNote && (
            <div style={{ background: '#f5f7fa', border: '1px solid #e0e0e0', borderRadius: '6px', padding: '16px', margin: '20px 0' }}>
              <p style={{ margin: '0 0 6px', fontSize: '12px', color: '#666', fontWeight: 'bold' }}>Note from the Department</p>
              <p style={{ margin: 0, fontSize: '14px', lineHeight: '1.5' }}>{adminNote}</p>
            </div>
          )}

          <div style={{ marginTop: '24px' }}>
            <a href={trackUrl} style={{ background: '#1B3A6B', color: '#fff', padding: '10px 20px', borderRadius: '4px', textDecoration: 'none', fontSize: '13px' }}>
              View Report Status →
            </a>
          </div>
        </div>

        <p style={{ fontSize: '11px', color: '#999', marginTop: '16px', textAlign: 'center' }}>
          Fairbanks North Star Borough Community Issue Reporter<br />
          This is an automated message. Please do not reply.
        </p>
      </body>
    </html>
  );
}
