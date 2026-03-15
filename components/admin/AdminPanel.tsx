'use client';
import { useState } from 'react';
import IssuesTable from './IssuesTable';
import DepartmentsTable from './DepartmentsTable';

interface Issue {
  id: string;
  reference_number: string;
  category: string;
  subcategory: string;
  description: string;
  location_address: string;
  location_lat: number | null;
  location_lng: number | null;
  photo_urls: string[];
  submitter_name: string;
  submitter_email: string;
  submitter_phone: string | null;
  status: string;
  admin_notes: string | null;
  routed_to: string;
  routed_email: string;
  is_state_road: boolean;
  created_at: string;
  updated_at: string;
}

interface Department {
  id: string;
  name: string;
  email: string;
  category: string;
  subcategory: string;
  jurisdiction: string;
}

interface Props {
  initialIssues: Issue[];
  initialDepartments: Department[];
}

type Tab = 'issues' | 'departments';

export default function AdminPanel({ initialIssues, initialDepartments }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>('issues');

  return (
    <div>
      {/* Admin header */}
      <div className="bg-primary text-white px-4 py-5">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm opacity-75 mb-1">FNSB Community Issue Reporter</p>
          <h1 className="text-2xl font-bold">Admin Panel</h1>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex gap-1">
            {(['issues', 'departments'] as Tab[]).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-3 text-sm font-medium border-b-2 capitalize transition-colors ${
                  activeTab === tab
                    ? 'border-primary text-primary'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab content */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        {activeTab === 'issues' && <IssuesTable issues={initialIssues} />}
        {activeTab === 'departments' && <DepartmentsTable departments={initialDepartments} />}
      </div>
    </div>
  );
}
