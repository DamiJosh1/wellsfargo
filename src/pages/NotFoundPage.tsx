import React from 'react';
import { Link } from 'react-router-dom';
import { AppFooter, AppHeader } from '../components/layout/Chrome';
import { PrimaryButton, SecondaryButton } from '../components/ui/FormControls';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F3] text-[#252525]">
      <AppHeader variant="public" />
      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 md:px-6 py-12">
        <div className="bg-white border border-[#D9D9D6] rounded-[4px] p-6 max-w-[560px]">
          <div className="text-[12px] font-semibold text-[#B21F2D]">404 — PAGE NOT FOUND</div>
          <h1 className="text-[22px] font-semibold text-[#252525] mt-1">
            We could not find that Wells Fargo Bank page
          </h1>
          <p className="text-[14px] text-[#5F6368] mt-2">
            The route you requested does not exist or may have moved. Use the links below to return
            to a valid section.
          </p>
          <div className="flex flex-wrap gap-3 mt-5">
            <Link to="/">
              <PrimaryButton>Back to Home</PrimaryButton>
            </Link>
            <Link to="/help">
              <SecondaryButton>Help Center</SecondaryButton>
            </Link>
          </div>
        </div>
      </main>
      <AppFooter compact />
    </div>
  );
}
