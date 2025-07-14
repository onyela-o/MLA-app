import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Header } from "../components/Header";
import { PageContainer } from "../components/PageContainer";
import Button from "../components/Button";
import axios from "axios";

const FitBit = ({ currentUser }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [status, setStatus] = useState("awaiting_connection");

  const calledOnce = useRef(false); // 🔒 prevents duplicate token exchange

  const handleConnect = () => {
    window.location.href = "/exercises/fitbit/connect";
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const code = params.get("code");
    const state = params.get("state");
    console.log("FitBit code:", code);
    console.log("FitBit state:", state);

    if (code && state && !calledOnce.current) {
      calledOnce.current = true; // 🔒 only run once no matter what
      setStatus("connecting");
      console.log("🔄 Connecting...");

      axios
        .post("/exercises/fitbit/token", { code, state })
        .then(async (res) => {
          console.log("✅ Fitbit connected:", res.data);
          setStatus("connected");
          const { access_token, refresh_token, scope, user_id } = res.data;
          console.log(res.data);

          try {
            const sleepResponse = await axios.get(`/exercises/fitbit/sleep?user_id=${user_id}`, {
              headers: { Authorization: `Bearer ${access_token}` },
            });
            console.log("Sleep data response:", sleepResponse.data);
          } catch (err) {
            console.error("Failed to fetch sleep data:", err.response?.data || err.message);
          }

          // Clean up query params from URL
          navigate("/fitbit", { replace: true });
        })
        .catch((err) => {
          console.error("❌ Fitbit connection failed:", err);
          setStatus("error");
        });
    }
  }, [location, navigate]);

  return (
    <PageContainer>
      <Header>FitBit</Header>

      {status === "connected" && <p>✅ Fitbit connected successfully!</p>}
      {status === "connecting" && <p>🔄 Connecting to Fitbit...</p>}
      {status === "error" && <p>❌ Something went wrong. Please try again.</p>}

      {status === "awaiting_connection" && (
        <Button onClick={handleConnect}>Get the latest data from your FitBit Account</Button>
      )}
    </PageContainer>
  );
};

export default FitBit;
