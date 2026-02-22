import { useAuth0 } from "@auth0/auth0-react";
import React from "react";

const Profile = () => {
  const { isAuthenticated, isLoading, user, logout } = useAuth0();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl font-semibold">
        Loading profile...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600 px-4">
      {isAuthenticated && user ? (
        <div className="bg-white p-8 rounded-2xl shadow-2xl text-center w-full max-w-md">
          <img
            src={user.picture}
            alt={user.name}
            className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-indigo-500"
          />

          <h2 className="text-2xl font-bold text-gray-800">{user.name}</h2>

          <p className="text-gray-600 mb-6">{user.email}</p>
        </div>
      ) : (
        <div className="bg-white p-8 rounded-2xl shadow-xl text-center">
          <h2 className="text-xl font-semibold text-gray-700">
            No User Logged In
          </h2>
        </div>
      )}
    </div>
  );
};

export default Profile;
