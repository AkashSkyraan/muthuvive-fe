import React from "react";
import Contact from "./Contact";
import HeroCard from "../../../components/cards/HeroCard";

const index = () => {
  return (
    <div>
      <HeroCard
        title="Contact Us"
        description="Let's connect! Reach out to us for enquiries, service details or expert assistance."
      />
      <Contact />
    </div>
  );
};

export default index;
