import React from "react";
import GatwickCheapParking from "@/containers/CheapMeetAndGreetParkingGatwick/CheapMeetAndGreetParkingGatwick";
import fetchAirport from "@/common/libs/fetchAirports";
import apiUrl from "@/common/config/apiUrl";
import Search from "@/containers/index/Search/Search";
import { AirportsObject } from "@/common/@types/airport";
import Seo from "@/common/Components/Seo/Seo";

interface CheapProps {
  airports: AirportsObject[];
  refer: string;
  seo: Record<string, string>;
}

export default function CheapMeetAndGreetParkingGatwick({
  airports,
  seo,
}: CheapProps) {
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
        top="Cheap Meet and"
        mid="Greet Parking"
        end="Gatwick"
        description="You do not have to keep delaying your trip abroad, you can take it right now. Surely, there is a lot of planning and overthinking involved when deciding to leave the country, whether for some holiday time or career-related matters."
      />
      <GatwickCheapParking />
    </>
  );
}

export async function getServerSideProps() {
  const airports = await fetchAirport(apiUrl);

  return {
    props: {
      seo: {
        title: "Cheap meet and greet parking Gatwick - Descent parking service",
        keywords:
          "Gatwick airport meet and greet parking, Gatwick meet and greet parking north terminal, Gatwick parking south terminal meet and greet, cheap meet and greet parking Gatwick",
        description:
          "One of the primary priorities for all travellers is searching for a decent parking spot at an inexpensive rate. Book our cheap meet and greet parking Gatwick.",
      },
      airports,
    },
  };
}
