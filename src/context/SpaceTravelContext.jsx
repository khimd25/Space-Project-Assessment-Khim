import {useState} from "react";
import SpaceTravelApi from "../services/SpaceTravelApi.jsx";
import React from "react";

export const SpaceTravelContext = React.createContext();

export const SpaceTravelProvider = (props) => {
  const [spacecrafts, setSpacecrafts] = useState([]);
  const [planets, setPlanets] = useState([]);

  const getPlanets = async () => {
    const response = await SpaceTravelApi.getPlanets();
    if (!response.isError) {
      setPlanets(response.data);
    }
    return response;
  };

  const getSpacecrafts = async () => {
    const response = await SpaceTravelApi.getSpacecrafts();
    if (!response.isError) {
      setSpacecrafts(response.data);
    }
    return response;
  };

  const buildSpacecraft = async (name, capacity, description, pictureUrl = undefined) => {
    const response = await SpaceTravelApi.buildSpacecraft({name, capacity, description, pictureUrl});
    if (!response.isError) {
      setSpacecrafts([...spacecrafts, response.data]);
    }
  };

  const destroySpacecraftById = async (id) => {
    const response = await SpaceTravelApi.destroySpacecraftById({id});
    if (!response.isError) {
      setSpacecrafts(spacecrafts.filter(spacecraft => spacecraft.id !== id));
    }
  };

  const sendSpacecraftToPlanet = async (spacecraftId, targetPlanetId) => {
    const response = await SpaceTravelApi.sendSpacecraftToPlanet({spacecraftId, targetPlanetId});
    if (!response.isError) {
      // Refresh both planets and spacecrafts from API so UI reflects the move
      const [planetsRes, spacecraftsRes] = await Promise.all([
        SpaceTravelApi.getPlanets(),
        SpaceTravelApi.getSpacecrafts()
      ]);
      if (!planetsRes.isError) setPlanets(planetsRes.data);
      if (!spacecraftsRes.isError) setSpacecrafts(spacecraftsRes.data);
    }
    return response;
  };

  // Add getSpacecraftById to context
  const getSpacecraftById = async ({ id }) => {
    return SpaceTravelApi.getSpacecraftById({ id });
  };

  return (
    <SpaceTravelContext.Provider value={{
      spacecrafts,
      planets,
      getPlanets,
      getSpacecrafts,
      buildSpacecraft,
      destroySpacecraftById,
      sendSpacecraftToPlanet,
      getSpacecraftById,
    }}>
      {props.children}
    </SpaceTravelContext.Provider>
  );
};

