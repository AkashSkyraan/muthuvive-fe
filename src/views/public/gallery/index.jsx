import React from "react";
import Gallery from "./Gallery";
import HeroCard from "../../../components/cards/HeroCard";

const index = () => {
  return (
    <div>
      <HeroCard
        title="Our Gallery"
        description=""
      />
      <Gallery />
    </div>
  );
};

export default index;
