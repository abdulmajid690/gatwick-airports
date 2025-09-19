import React from "react";
import GatwickMeetAndGreetNorthTerminal from "@/containers/GatwickMeetAndGreetParkingNorthTerminal/GatwickMeetAndGreetParkingNorthTerminal";
import Search from "@/containers/index/Search/Search";
import fetchAirport from "@/common/libs/fetchAirports";
import apiUrl from "@/common/config/apiUrl";
import { AirportsObject } from "@/common/@types/airport";
import Seo from "@/common/Components/Seo/Seo";

interface NorthTerminalProps {
  airports: AirportsObject[];
  seo: Record<string, string>;
}

export default function GatwickMeetAndGreetParkingNorthTerminal({
  airports,
  seo,
}: NorthTerminalProps) {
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
        top="Gatwick Meet and"
        mid="Greet Parking North"
        end="Terminal"
        description="Perhaps it is time to travel abroad and rejuvenate during your holidays, or maybe you need to go on a business-related trip."
      />
      <GatwickMeetAndGreetNorthTerminal />
    </>
  );
}

export async function getServerSideProps() {
  const airports = await fetchAirport(apiUrl);

  return {
    props: {
      seo: {
        title:
          "Gatwick airport meet and greet parking north terminal - Book now",
        keywords:
          "Gatwick airport meet and greet parking, Gatwick meet and greet parking north terminal, Gatwick parking south terminal meet and greet, cheap meet and greet parking Gatwick",
        description:
          "If you are searching for a parking space that saves time, then the services at Gatwick airport meet and greet parking north terminal are a great choice for you.",
      },
      airports,
    },
  };
}
