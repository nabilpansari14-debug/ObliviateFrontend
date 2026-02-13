import React from 'react';

const Profile = () => {
  return (
    <>
      <header className="flex justify-between items-center px-12 py-8 bg-white border-b border-stone-200">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-semibold text-stone-900 tracking-tight">Profile</h1>
          <p className="text-sm text-stone-500 font-medium">Your account information</p>
        </div>
      </header>
      <div className="flex-1 overflow-y-auto p-12">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-10 shadow-sm">
            <p className="text-stone-600">Profile page coming soon...</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;

