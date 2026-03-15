import * as React from 'react';

interface Props {
  referenceNumber: string;
  category: string;
  subcategory: string;
  departmentName: string;
  submitterName: string;
}

export function CitizenConfirmation({
  referenceNumber,
  category,
  subcategory,
  departmentName,
  submitterName,
}: Props) {
  const trackUrl = `${process.env.NEXT_PUBLIC_SITE_URL ?? 'https://fnsb-community-reporter.vercel.app'}/track/${referenceNumber}`;

  return (
    <html>
      <body style={{ fontFamily: 'Arial, sans-serif', color: '#1a1a1a', maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
        <div style={{ backgroundColor: '#1B3A6B', color: '#fff', padding: '16px 20px', borderRadius: '6px 6px 0 0' }}>
          <h1 style={{ margin: 0, fontSize: '18px' }}>Report Received</h1>
          <p style={{ margin: '4px 0 0', fontSize: '13px', opacity: 0.8 }}>Fairbanks North Star Borough</p>
        </div>

        <div style={{ border: '1px solid #e0e0e0', borderTop: 'none', padding: '24px', borderRadius: '0 0 6px 6px' }}>
          <p style={{ fontSize: '15px' }}>Hello {submitterName},</p>
          <p style={{ fontSize: '14px', lineHeight: '1.6' }}>
            Thank you for submitting a community issue report to the Fairbanks North Star Borough. We have received your report and notified the responsible department.
          </p>

          <div style={{ background: '#f5f7fa', border: '1px solid #e0e0e0', borderRadius: '6px', padding: '16px', margin: '20px 0' }}>
            <p style={{ margin: '0 0 8px', fontSize: '12px', color: '#666', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Your Reference Number</p>
            <p style={{ margin: 0, fontSize: '22px', fontWeight: 'bold', color: '#1B3A6B', letterSpacing: '1px' }}>{referenceNumber}</p>
          </div>

          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '20px' }}>
            <tbody>
              <tr>
                <td style={{ fontSize: '13px', color: '#666', padding: '4px 12px 4px 0', width: '140px', fontWeight: 'bold' }}>Category</td>
                <td style={{ fontSize: '13px', padding: '4px 0' }}>{category} — {subcategory}</td>
              </tr>
              <tr>
                <td style={{ fontSize: '13px', color: '#666', padding: '4px 12px 4px 0', fontWeight: 'bold' }}>Routed to</td>
                <td style={{ fontSize: '13px', padding: '4px 0' }}>{departmentName}</td>
              </tr>
            </tbody>
          </table>

          <p style={{ fontSize: '14px', lineHeight: '1.6', color: '#555' }}>
            You can check the status of your report at any time using your reference number. The department will review your report and take appropriate action.
          </p>

          <div style={{ marginTop: '20px' }}>
            <a href={trackUrl} style={{ background: '#1B3A6B', color: '#fff', padding: '10px 20px', borderRadius: '4px', textDecoration: 'none', fontSize: '13px' }}>
              Track Your Report →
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
