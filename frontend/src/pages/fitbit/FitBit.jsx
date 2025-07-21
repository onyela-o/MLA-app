import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Header } from "../../components/Header";
import Button from "../../components/Button";
import axios from "axios";
import SleepSummarySection from "./SleepSummarySection";
import ActivitySummarySection from "./ActivitySummarySection";
import { Box } from "@mui/material";
import { gridContainerStyles } from "./FitBit.styles";
import { getReadableDate } from "../../consts/dateFormats";
import { reportError } from "../../utils/reportError";

const FitBit = () => {
  // TODO: At present this component does not use any custom hooks, and if I had longer, I would refactor it to use them for better separation of concerns.
  // This would make the component cleaner and easier to test.
  const location = useLocation();
  const navigate = useNavigate();
  const [status, setStatus] = useState("awaiting_connection");

  const [lastFetched, setLastFetched] = useState(null);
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

          try {
            const [sleepRes, goalsRes, activityRes] = await Promise.all([
              axios.get(`/exercises/fitbit/sleep?user_id=${user_id}`, {
                headers: { Authorization: `Bearer ${access_token}` },
              }),
              axios.get(`/exercises/fitbit/goals?user_id=${user_id}`, {
                headers: { Authorization: `Bearer ${access_token}` },
              }),
              axios.get(`/exercises/fitbit/activity?user_id=${user_id}`, {
                headers: { Authorization: `Bearer ${access_token}` },
              }),
            ]);

            setSleepData(sleepRes.data);
            setGoalsData(goalsRes.data);
            setWeeklyActivityData(activityRes.data.weeklySummary);
            setDailyActivityData(activityRes.data.dailySummary);
            setLastFetched(getReadableDate());
            setStatus("connected");
          } catch (err) {
            reportError(err, "fitbit-fetch", {
              step: "data-fetch",
              details: err.response?.data || err.message,
            });
            setStatus("error");
          }
        })
        .catch((err) => {
          reportError(err, "fitbit-fetch", {
            step: "token-exchange",
          });
          setStatus("error");
        });
    }
  }, [location.search]);

  // Clean URL after all data is loaded
  useEffect(() => {
    if (sleepData && goalsData && weeklyActivityData && dailyActivityData && lastFetched) {
      navigate("/fitbit", { replace: true });
    }
  }, [sleepData, goalsData, weeklyActivityData, dailyActivityData, lastFetched, navigate]);

  return (
    <>
      <div aria-live="polite">
        <Header>Weekly FitBit Data</Header>
        <Button onClick={handleConnect} style={{ marginBottom: "16px" }}>
          Get the latest data from your FitBit Account
        </Button>
        {lastFetched && <p>Last fetched at: {lastFetched}</p>}

        {status === "connecting" && (
          <p>
            <span aria-hidden="true">🔄</span> Connecting to Fitbit...
          </p>
        )}

        {status === "error" && (
          <p>
            <span aria-hidden="true">❌</span> Something went wrong. Please try again.
          </p>
        )}
      </div>

      {status === "connected" && (
        <>
          <div aria-live="polite">
            <Box sx={gridContainerStyles}>
              <ActivitySummarySection
                goalsData={goalsData}
                dailyActivityData={dailyActivityData}
                weeklyActivityData={weeklyActivityData}
              />
            </Box>
            <Box sx={gridContainerStyles}>
              {sleepData && <SleepSummarySection sleepData={sleepData} />}
            </Box>
          </div>
        </>
      )}
    </>
  );
};

export default FitBit;
