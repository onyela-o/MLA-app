import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Header } from "../../components/Header";
import { PageContainer } from "../../components/PageContainer";
import Button from "../../components/Button";
import axios from "axios";
import { Box, Typography } from "@mui/material";
import SleepSummary from "./SleepSummary";
import { ActivitySummaryCard } from "./FitBitCards";
import { SportsScore, EventAvailable, ShowChart } from "@mui/icons-material";

const FitBit = ({ currentUser }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [status, setStatus] = useState("awaiting_connection");

  const [sleepData, setSleepData] = useState(null);
  const [goalsData, setGoalsData] = useState(null);
  const [weeklyActivityData, setWeeklyActivityData] = useState(null);
  const [dailyActivityData, setDailyActivityData] = useState(null);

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
            setWeeklyActivityData(activityRes.data.weeklySummary);
            setDailyActivityData(activityRes.data.dailySummary);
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
    if (sleepData && goalsData && weeklyActivityData && dailyActivityData) {
      navigate("/fitbit", { replace: true });
    }
  }, [sleepData, goalsData, weeklyActivityData, dailyActivityData, navigate]);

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

            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: 2,
                justifyContent: "flex-start",
              }}
            >
              {goalsData && (
                <Box
                  sx={{
                    flex: { xs: "1 1 100%", md: "1 1 30%" }, // full width on mobile, 3 per row on desktop
                  }}
                >
                  <ActivitySummaryCard
                    title="Overall Daily Goals"
                    data={goalsData.goals}
                    icon={SportsScore}
                  />
                </Box>
              )}

              {dailyActivityData && (
                <Box
                  sx={{
                    flex: { xs: "1 1 100%", md: "1 1 30%" },
                  }}
                >
                  <ActivitySummaryCard
                    title="Activity for today"
                    data={dailyActivityData}
                    icon={EventAvailable}
                  />
                </Box>
              )}

              {weeklyActivityData && (
                <Box
                  sx={{
                    flex: { xs: "1 1 100%", md: "1 1 30%" },
                  }}
                >
                  <ActivitySummaryCard
                    title="Activity for the week"
                    data={weeklyActivityData}
                    icon={ShowChart}
                  />
                </Box>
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
