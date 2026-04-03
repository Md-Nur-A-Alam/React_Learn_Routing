import React from 'react';
import { AiTwotoneSetting } from 'react-icons/ai';
import { FaUser, FaBell, FaPalette, FaLock } from 'react-icons/fa';

const Settings = () => {
  return (
    <div className="p-6 lg:p-10 bg-base-100 min-h-screen">
      <div className="max-w-3xl mx-auto">
        <header className="flex items-center gap-4 mb-10">
          <AiTwotoneSetting className="text-4xl text-primary" />
          <h1 className="text-4xl font-bold">Settings</h1>
        </header>

        <div className="space-y-6">
          {/* Account Section */}
          <section className="card bg-base-200 shadow-sm">
            <div className="card-body">
              <h2 className="card-title text-lg border-b border-base-300 pb-2 mb-4">
                <FaUser className="text-sm" /> Account Profile
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label"><span className="label-text">Display Name</span></label>
                  <input type="text" placeholder="Admin User" className="input input-bordered" />
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text">Email Address</span></label>
                  <input type="email" placeholder="admin@example.com" className="input input-bordered" />
                </div>
              </div>
            </div>
          </section>

          {/* Preferences Section */}
          <section className="card bg-base-200 shadow-sm">
            <div className="card-body">
              <h2 className="card-title text-lg border-b border-base-300 pb-2 mb-4">
                <FaPalette className="text-sm" /> Appearance & Notifications
              </h2>
              
              <div className="form-control w-52">
                <label className="label cursor-pointer">
                  <span className="label-text text-md">Dark Mode</span> 
                  <input type="checkbox" className="toggle toggle-primary" defaultChecked />
                </label>
              </div>

              <div className="form-control w-52">
                <label className="label cursor-pointer">
                  <span className="label-text text-md">Email Notifications</span> 
                  <input type="checkbox" className="toggle toggle-secondary" />
                </label>
              </div>
            </div>
          </section>

          {/* Privacy Section */}
          <section className="card bg-base-200 shadow-sm">
            <div className="card-body">
              <h2 className="card-title text-lg border-b border-base-300 pb-2 mb-4">
                <FaLock className="text-sm" /> Security
              </h2>
              <button className="btn btn-outline btn-error btn-sm w-fit">
                Reset Password
              </button>
              <p className="text-xs text-base-content/60 mt-2">
                Last password change was 3 months ago.
              </p>
            </div>
          </section>

          {/* Save Button */}
          <div className="flex justify-end pt-4">
            <button className="btn btn-primary px-8">Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;