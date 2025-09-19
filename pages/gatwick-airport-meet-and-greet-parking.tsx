import React from "react";
import fetchAirport from "@/common/libs/fetchAirports";
import apiUrl from "@/common/config/apiUrl";
import GatwickAirportMeetAndGreet from "@/containers/GatwickAirportMeetAndGreetParking/GatwickAirportMeetAndGreetParking";
import { AirportsObject } from "@/common/@types/airport";
import Search from "@/containers/index/Search/Search";
import Seo from "@/common/Components/Seo/Seo";

interface GatwickAirportProps {
  airports: AirportsObject[];
  refer: string;
  seo: Record<string, string>;
}

export default function GatwickAirportMeetAndGreetParking({
  airports,
  refer,
  seo,
}: GatwickAirportProps) {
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
        top="Gatwick Airport"
        mid="Meet and Greet"
        end="Parking"
        description="You may be thinking of taking a break from your busy routine. One of the best ways to do so is by going to foreign destinations."
      />
      <GatwickAirportMeetAndGreet />
    </>
  );
}

export async function getServerSideProps() {
  const airports = await fetchAirport(apiUrl);

  return {
    props: {
      seo: {
        title: "Gatwick Airport Meet and Greet Parking | Book Now our service",
        keywords:
          "Gatwick airport meet and greet parking, Gatwick meet and greet parking north terminal, Gatwick parking south terminal meet and greet, cheap meet and greet parking Gatwick",
        description:
          "Book Gatwick airport meet and greet parking with meetandgreetgatwickairportparking.co.uk the convenient and luxury-laden facility. So Don't feel apprehensive!",
      },
      airports,
    },
  };
}
