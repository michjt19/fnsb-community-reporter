import { Resend } from 'resend';
import { render } from '@react-email/render';
import * as React from 'react';
import { DepartmentNotification } from './templates/DepartmentNotification';
import { CitizenConfirmation } from './templates/CitizenConfirmation';
import { StatusUpdate } from './templates/StatusUpdate';

const resend = new Resend(process.env.RESEND_API_KEY);

const FROM = 'FNSB Community Reporter <noreply@fnsb-reporter.vercel.app>';

export interface DepartmentNotificationPayload {
  referenceNumber: string;
  category: string;
  subcategory: string;
  description: string;
  locationAddress: string;
  photoUrls: string[];
  submitterName: string;
  submitterEmail: string;
  submitterPhone?: string;
  departmentEmail: string;
  departmentName: string;
}

export interface CitizenConfirmationPayload {
  referenceNumber: string;
  category: string;
  subcategory: string;
  departmentName: string;
  submitterEmail: string;
  submitterName: string;
}

export interface StatusUpdatePayload {
  referenceNumber: string;
  newStatus: string;
  adminNote?: string;
  submitterEmail: string;
  submitterName: string;
}

export async function sendDepartmentNotification(payload: DepartmentNotificationPayload): Promise<void> {
  const html = await render(
    React.createElement(DepartmentNotification, {
      ...payload,
      timestamp: new Date().toISOString(),
    })
  );

  await resend.emails.send({
    from: FROM,
    to: payload.departmentEmail,
    subject: `[${payload.referenceNumber}] New Report: ${payload.category} — ${payload.subcategory}`,
    html,
  });
}

export async function sendCitizenConfirmation(payload: CitizenConfirmationPayload): Promise<void> {
  const html = await render(
    React.createElement(CitizenConfirmation, payload)
  );

  await resend.emails.send({
    from: FROM,
    to: payload.submitterEmail,
    subject: `Your FNSB report has been received — ${payload.referenceNumber}`,
    html,
  });
}

export async function sendStatusUpdate(payload: StatusUpdatePayload): Promise<void> {
  const html = await render(
    React.createElement(StatusUpdate, payload)
  );

  await resend.emails.send({
    from: FROM,
    to: payload.submitterEmail,
    subject: `Update on your FNSB report ${payload.referenceNumber}`,
    html,
  });
}
