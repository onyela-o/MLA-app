import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Layout from "../components/Layout/Layout";
import MainLayout from "../layouts/MainLayout";
import PublicLayout from "../layouts/PublicLayout";

import Login from "../pages/Login/Login";
import Signup from "../pages/Signup";
import TrackExercise from "../pages/TrackExercise";
import Statistics from "../pages/statistics/Statistics";
import Journal from "../pages/journal/Journal";
import FitBit from "../pages/fitbit/FitBit";
import ActivityList from "../pages/activityfinder/ActivityListPage";
import Profile from "../pages/Profile";
import ResetPassword from "../pages/Password/ResetPassword";
import ChangePassword from "../pages/Password/ChangePassword";

export default function AppRoutes({ isLoggedIn, currentUser, onLogin, onLogout }) {
  return (
    <Routes>
      <Route element={<Layout />}>
        {!isLoggedIn ? (
          <>
            <Route element={<PublicLayout />}>
              <Route path="/login" element={<Login onLogin={onLogin} />} />
              <Route path="/signup" element={<Signup onSignup={onLogin} />} />
              <Route path="/resetPassword" element={<ResetPassword />} />
            </Route>
            <Route path="*" element={<Navigate to="/login" />} />
          </>
        ) : (
          <>
            <Route element={<MainLayout onLogout={onLogout} />}>
              <Route path="/trackExercise" element={<TrackExercise currentUser={currentUser} />} />
              <Route path="/statistics" element={<Statistics currentUser={currentUser} />} />
              <Route path="/journal" element={<Journal currentUser={currentUser} />} />
              <Route path="/fitbit" element={<FitBit />} />
              <Route path="/activityfinder" element={<ActivityList currentUser={currentUser} />} />
              <Route path="/myProfile" element={<Profile currentUser={currentUser} />} />
              <Route
                path="/changePassword"
                element={<ChangePassword currentUser={currentUser} />}
              />
              <Route index element={<Navigate to="/trackExercise" />} />
              <Route path="*" element={<Navigate to="/trackExercise" />} />
            </Route>
          </>
        )}
      </Route>
    </Routes>
  );
}
