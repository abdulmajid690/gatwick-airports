import React from "react";
import apiUrl from "@/common/config/apiUrl";
import fetchAirport from "@/common/libs/fetchAirports";
import Search from "@/containers/index/Search/Search";
import { AirportsObject } from "@/common/@types/airport";
import GatwickSouthTerminal from "@/containers/GatwickParkingSouthTerminalMeetAndGreet/GatwickParkingSouthTerminalMeetAndGreet";
import Seo from "@/common/Components/Seo/Seo";

interface SouthTerminalProps {
  airports: AirportsObject[];
  seo: Record<string, string>;
}

export default function GatwickParkingSouthTerminalMeetAndGreet({
  airports,
  seo,
}: SouthTerminalProps) {
  return (
    <>
      <Seo
        title={seo.title}
        keywords={seo.keywords}
        description={seo.description}
      />
      <Search
        airports={airports}
        defaultAirport="LGW"
        refer="/search"
        top="Gatwick Parking"
        mid="South Terminal"
        end="Meet and Greet"
        description="While making the difficult decision to travel out of the country, everyone is met with the problem of being overwhelmed by the many tasks ahead. This is quite common and completely understandable."
      />
      <GatwickSouthTerminal />
    </>
  );
}

export async function getServerSideProps() {
  const airports = await fetchAirport(apiUrl);

  return {
    props: {
      seo: {
        title: "Our best & cheap Gatwick parking south terminal meet and greet",
        keywords:
          "Gatwick airport meet and greet parking, Gatwick meet and greet parking north terminal, Gatwick parking south terminal meet and greet, cheap meet and greet parking Gatwick",
        description:
          "Our parking facility at Gatwick Parking South Terminal Meet and Greet is convenient, affordable, Hassle and Stress-free. Therefore, book confidently with us!",
      },
      airports,
    },
  };
}
