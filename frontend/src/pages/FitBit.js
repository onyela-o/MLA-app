import React, { useEffect } from "react";
import { Header } from "../components/Header";
import { PageContainer } from "../components/PageContainer";
import { useConnectFitBit } from "../hooks/useFitBit";
import Button from "../components/Button";

const FitBit = ({ currentUser }) => {
  const { request, response, loading, error } = useConnectFitBit();

  console.log("FitBit data:", response);

  const handleConnect = () => {
    window.location.href = "/exercises/fitbit/connect";
  };
  return (
    <PageContainer>
      <Header>FitBit</Header>
      <Button onClick={handleConnect}>Connect your FitBit Account</Button>
    </PageContainer>
  );
};

export default FitBit;
