import React, { useEffect } from "react";
import { Header } from "../components/Header";
import { PageContainer } from "../components/PageContainer";
import { useFitBit } from "../hooks/useFitBit";

const FitBit = ({ currentUser }) => {
  const { request, response, loading, error } = useFitBit();

  useEffect(() => {
    const fetchData = async () => {
      await request();
    };

    fetchData();
  }, [currentUser]);

  console.log("FitBit data:", response);
  return (
    <PageContainer>
      <Header>FitBit</Header>
    </PageContainer>
  );
};

export default FitBit;
