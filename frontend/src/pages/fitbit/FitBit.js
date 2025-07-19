import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Header } from "../../components/Header";
import { PageContainer } from "../../components/PageContainer";
import Button from "../../components/Button";
import axios from "axios";
import { Box, Typography } from "@mui/material";
import SleepSummary from "./SleepSummary";
import { ActivitySummaryCard } from "./FitBitCards";
import { SportsScore, ShowChart } from "@mui/icons-material";

const calculateAverages = (weeklyData) => {
  if (!weeklyData || weeklyData.length === 0) return null;
  const total = weeklyData?.reduce((total, day) => {
    total += day.value;
    return total;
  }, 0);
  return Math.round(total / weeklyData.length);
};

const summariseWeeklyActivity = (activityData) => {
  const { steps, floors, activeMinutes } = activityData;
  const weeklySteps = calculateAverages(steps);
  const weeklyFloors = calculateAverages(floors);
  const weeklyActiveMinutes = calculateAverages(activeMinutes);
  return {
    steps: weeklySteps,
    floors: weeklyFloors,
    activeMinutes: weeklyActiveMinutes,
  };
};

const FitBit = ({ currentUser }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [status, setStatus] = useState("awaiting_connection");

  const [sleepData, setSleepData] = useState(null);
  const [goalsData, setGoalsData] = useState(null);
  const [activityData, setActivityData] = useState(null);

  const calledOnce = useRef(false);

  const handleConnect = () => {
    window.location.href = "/exercises/fitbit/connect";
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const code = params.get("code");
    const state = params.get("state");

    if (code && state && !calledOnce.current) {
      calledOnce.current = true;
      setStatus("connecting");

      axios
        .post("/exercises/fitbit/token", { code, state })
        .then(async (res) => {
          const { access_token, user_id } = res.data;
          console.log("Access Token:", access_token);
          console.log("User ID:", user_id);

          try {
            const [sleepRes, goalsRes, activityRes] = await Promise.all([
              axios.get(`/exercises/fitbit/sleep?user_id=${user_id}`, {
                headers: { Authorization: `Bearer ${access_token}` },
              }),
              axios.get(`/exercises/fitbit/goals?user_id=${user_id}`, {
                headers: { Authorization: `Bearer ${access_token}` },
              }),
              axios.get(`/exercises/fitbit/weekly-activity?user_id=${user_id}`, {
                headers: { Authorization: `Bearer ${access_token}` },
              }),
            ]);

            setSleepData(sleepRes.data);
            setGoalsData(goalsRes.data);
            setActivityData(summariseWeeklyActivity(activityRes.data));
            setStatus("connected");
          } catch (err) {
            console.error("❌ Error fetching Fitbit data:", err.response?.data || err.message);
            setStatus("error");
          }
        })
        .catch((err) => {
          console.error("❌ Fitbit token exchange failed:", err);
          setStatus("error");
        });
    }
  }, [location.search]);

  // ✅ Clean URL after all data is loaded
  useEffect(() => {
    if (sleepData && goalsData && activityData) {
      navigate("/fitbit", { replace: true });
    }
  }, [sleepData, goalsData, activityData, navigate]);

  return (
    <PageContainer>
      <div aria-live="polite">
        {(status === "awaiting_connection" || status === "connecting") && (
          <Header>Weekly FitBit Data</Header>
        )}
        {status === "connecting" && <p>🔄 Connecting to Fitbit...</p>}
        {status === "error" && <p>❌ Something went wrong. Please try again.</p>}
        {status === "awaiting_connection" && (
          <Button onClick={handleConnect}>Get the latest data from your FitBit Account</Button>
        )}
      </div>

      {status === "connected" && (
        <Box
          sx={{
            display: "flex",
            gap: 2, // space between cards
            flexWrap: "wrap", // allows wrapping on small screens
            justifyContent: "start", // aligns left, or use center
          }}
        >
          <Box sx={{ mt: 4 }}>
            <Typography variant="h5" gutterBottom sx={{ mb: 2 }}>
              🏃 Activity Summary
            </Typography>

            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
              {goalsData && (
                <ActivitySummaryCard
                  title="Daily Goals"
                  data={goalsData.goals}
                  icon={SportsScore}
                />
              )}
              {activityData && (
                <ActivitySummaryCard title="Weekly Activity" data={activityData} icon={ShowChart} />
              )}
            </Box>
          </Box>

          {sleepData && <SleepSummary sleepData={sleepData} />}
        </Box>
      )}
    </PageContainer>
  );
};

export default FitBit;
