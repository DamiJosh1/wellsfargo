import React, { useState } from 'react';
import { useBankStore } from '../../services/bankStore';
import {
  ApplicationStatus,
  DemoApplication,
  DisputeCase,
  DisputeStatus,
} from '../../types/banking';
import {
  AlertMessage,
  Breadcrumbs,
  EmptyState,
  PageTitle,
  StatusText,
} from '../../components/ui/FeedbackAndData';
import {
  FormField,
  PrimaryButton,
  SecondaryButton,
  SelectInput,
  TextInput,
} from '../../components/ui/FormControls';
import { formatCurrency, formatShortDate } from '../../utils/formatters';

export function AdminApplicationsPage() {
  const { applications, updateApplicationStatusAdmin } = useBankStore();
  const [selectedApp, setSelectedApp] = useState<DemoApplication | null>(null);
  const [notice, setNotice] = useState('');

  const handleAction = (
    app: DemoApplication,
    status: ApplicationStatus,
    reason: string
  ) => {
    updateApplicationStatusAdmin(app.id, status, reason);
    setNotice(
      `Application ${app.referenceId} updated to "${status}" and recorded in the audit log.`
    );
    if (selectedApp?.id === app.id) {
      setSelectedApp({ ...app, demoStatus: status });
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <Breadcrumbs
          items={[{ label: 'Admin', to: '/admin' }, { label: 'Applications' }]}
        />
        <PageTitle
          title="Applications Queue"
          subtitle="Review product application records."
        />
      </div>

      {notice && <AlertMessage tone="success">{notice}</AlertMessage>}

      {selectedApp && (
        <div className="bg-white border border-[#D9D9D6] rounded-[4px] p-5 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-[#D9D9D6]">
            <h2 className="text-[16px] font-semibold text-[#252525]">
              Application Detail — {selectedApp.referenceId}
            </h2>
            <SecondaryButton onClick={() => setSelectedApp(null)}>Close</SecondaryButton>
          </div>
          <div className="text-[14px] space-y-1">
            <div>
              <span className="text-[#5F6368]">Applicant: </span>
              <span className="font-semibold">{selectedApp.applicantDisplayName}</span>
            </div>
            <div>
              <span className="text-[#5F6368]">Product: </span>
              {selectedApp.product}
            </div>
            <div>
              <span className="text-[#5F6368]">Notes: </span>
              {selectedApp.notes}
            </div>
          </div>
          <div className="flex flex-wrap gap-2 pt-2">
            <PrimaryButton
              onClick={() =>
                handleAction(selectedApp, 'Reviewed', 'Marked reviewed in applications queue')
              }
            >
              Mark reviewed
            </PrimaryButton>
            <SecondaryButton
              onClick={() =>
                handleAction(
                  selectedApp,
                  'Info Requested',
                  'Requested additional information'
                )
              }
            >
              Request information
            </SecondaryButton>
            <SecondaryButton
              onClick={() =>
                handleAction(
                  selectedApp,
                  'Declined',
                  'Declined application record'
                )
              }
            >
              Decline application
            </SecondaryButton>
          </div>
        </div>
      )}

      {applications.length === 0 ? (
        <EmptyState
          title="No applications"
          description="No applications are currently queued."
        />
      ) : (
        <div className="bg-white border border-[#D9D9D6] rounded-[4px] overflow-hidden">
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-[#F0F0ED] border-b border-[#D9D9D6] text-[12px] font-semibold text-[#5F6368]">
                  <th className="py-2.5 px-4">Reference</th>
                  <th className="py-2.5 px-4">Applicant display name</th>
                  <th className="py-2.5 px-4">Product</th>
                  <th className="py-2.5 px-4">Submitted date</th>
                  <th className="py-2.5 px-4">Status</th>
                  <th className="py-2.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((app) => (
                  <tr
                    key={app.id}
                    className="border-b border-[#D9D9D6] last:border-b-0 text-[14px]"
                  >
                    <td className="py-3 px-4 font-semibold tabular-nums">
                      {app.referenceId}
                    </td>
                    <td className="py-3 px-4">{app.applicantDisplayName}</td>
                    <td className="py-3 px-4 text-[#5F6368]">{app.product}</td>
                    <td className="py-3 px-4 tabular-nums text-[#5F6368]">
                      {formatShortDate(app.submittedDate)}
                    </td>
                    <td className="py-3 px-4">
                      <StatusText status={app.demoStatus} />
                    </td>
                    <td className="py-3 px-4 text-right">
                      <SecondaryButton onClick={() => setSelectedApp(app)}>
                        Review
                      </SecondaryButton>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden divide-y divide-[#D9D9D6]">
            {applications.map((app) => (
              <div key={app.id} className="p-4 space-y-2">
                <div className="font-semibold text-[#252525]">
                  {app.referenceId} — {app.applicantDisplayName}
                </div>
                <div className="text-[12px] text-[#5F6368]">
                  {app.product} · {formatShortDate(app.submittedDate)}
                </div>
                <div className="flex justify-between items-center">
                  <StatusText status={app.demoStatus} />
                  <SecondaryButton onClick={() => setSelectedApp(app)}>
                    Review
                  </SecondaryButton>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function AdminDisputesPage() {
  const { disputes, updateDisputeAdmin } = useBankStore();
  const [editing, setEditing] = useState<DisputeCase | null>(null);
  const [nextStatus, setNextStatus] = useState<DisputeStatus>('Under Review');
  const [internalNote, setInternalNote] = useState('');
  const [notice, setNotice] = useState('');

  const openEditor = (d: DisputeCase) => {
    setEditing(d);
    setNextStatus(d.status);
    setInternalNote(d.internalNote || '');
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    updateDisputeAdmin(editing.id, nextStatus, internalNote);
    setNotice(
      `Updated case ${editing.referenceId} to "${nextStatus}" and recorded an entry in the audit log.`
    );
    setEditing(null);
  };

  return (
    <div className="space-y-5">
      <div>
        <Breadcrumbs
          items={[{ label: 'Admin', to: '/admin' }, { label: 'Disputes' }]}
        />
        <PageTitle
          title="Disputes Queue"
          subtitle="Manage dispute case statuses and internal review notes."
        />
      </div>

      <AlertMessage tone="info" title="Operational Safeguard">
        Updating a dispute case updates session review records only and does not alter account
        balances.
      </AlertMessage>

      {notice && <AlertMessage tone="success">{notice}</AlertMessage>}

      {editing && (
        <form
          onSubmit={handleSave}
          className="bg-white border border-[#D9D9D6] rounded-[4px] p-5 space-y-3 max-w-[600px]"
        >
          <h2 className="text-[16px] font-semibold text-[#252525]">
            Update Case — {editing.referenceId}
          </h2>
          <FormField id="adm-dsp-status" label="Case Status">
            <SelectInput
              id="adm-dsp-status"
              value={nextStatus}
              onChange={(e) => setNextStatus(e.target.value as DisputeStatus)}
            >
              <option value="Submitted">Submitted</option>
              <option value="Under Review">Under Review</option>
              <option value="Resolved">Resolved</option>
            </SelectInput>
          </FormField>
          <FormField id="adm-dsp-note" label="Internal Note">
            <TextInput
              id="adm-dsp-note"
              value={internalNote}
              onChange={(e) => setInternalNote(e.target.value)}
              placeholder="Add an internal note"
            />
          </FormField>
          <div className="flex gap-3">
            <PrimaryButton type="submit">Save Update</PrimaryButton>
            <SecondaryButton onClick={() => setEditing(null)}>Cancel</SecondaryButton>
          </div>
        </form>
      )}

      {disputes.length === 0 ? (
        <EmptyState
          title="No disputes"
          description="No dispute cases have been created in this session."
        />
      ) : (
        <div className="bg-white border border-[#D9D9D6] rounded-[4px] divide-y divide-[#D9D9D6]">
          {disputes.map((d) => (
            <div
              key={d.id}
              className="p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
            >
              <div>
                <div className="font-semibold text-[#252525] text-[15px]">
                  {d.referenceId} — {d.transactionDescription} (
                  {formatCurrency(d.transactionAmount)})
                </div>
                <div className="text-[13px] text-[#5F6368] mt-0.5">
                  Reason: {d.reason} · Created: {formatShortDate(d.createdAt)}
                </div>
                {d.internalNote && (
                  <div className="text-[12px] text-[#5F6368] mt-1">
                    Internal note: {d.internalNote}
                  </div>
                )}
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <StatusText status={d.status} />
                <SecondaryButton onClick={() => openEditor(d)}>
                  Update case
                </SecondaryButton>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
