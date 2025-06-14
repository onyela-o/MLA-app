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
import Profile from "../pages/Profile";
import Layout from "../components/Layout/Layout";
import ResetPassword from "../pages/ResetPassword";
import ChangePassword from "../pages/ChangePassword";

export default function AppRoutes({ isLoggedIn, currentUser, onLogin, onLogout }) {
  return (
    <Routes>
      {!isLoggedIn ? (
        <>
          <Route element={<PublicLayout />}>
            <Route path="/login" element={<Login onLogin={onLogin} />} />
            <Route path="/signup" element={<Signup onSignup={onLogin} />} />
          </Route>
          <Route path="/resetPassword" element={<ResetPassword />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </>
      ) : (
        <>
          <Route element={<MainLayout onLogout={onLogout} />}>
            <Route
              path="/trackExercise"
              element={
                <Layout>
                  <TrackExercise currentUser={currentUser} />
                </Layout>
              }
            />
            <Route
              path="/statistics"
              element={
                <Layout>
                  <Statistics currentUser={currentUser} />
                </Layout>
              }
            />
            <Route
              path="/journal"
              element={
                <Layout>
                  <Journal currentUser={currentUser} />
                </Layout>
              }
            />
            <Route
              path="/changePassword"
              element={<ChangePassword currentUser={currentUser} />}
            />
            <Route
              path="/profile"
              element={
                <Layout>
                  <Profile currentUser={currentUser} />
                </Layout>
              }
            />
            <Route path="/" element={<Navigate to="/trackExercise" />} />
          </Route>
          <Route path="*" element={<Navigate to="/" />} />
        </>
      )}
    </Routes>
  );
}
