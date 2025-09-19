import React from "react";
import CompaniesContainer from "../containers/Search/Companies/CompaniesContainer";
import fetchAirport from "../common/libs/fetchAirports";
import apiUrl from "../common/config/apiUrl";
import { AirportsObject } from "../common/@types/airport";
import Seo from "@/common/Components/Seo/Seo";

interface SearchProps {
  airports: AirportsObject[];
  seo: Record<string, string>;
}

export default function search({ airports, seo }: SearchProps) {
  return (
    <>
      <Seo title={seo.title} />
      <CompaniesContainer airports={airports} refer="/search" />
    </>
  );
}

export async function getServerSideProps() {
  const airports = await fetchAirport(apiUrl);

  return {
    props: {
      seo: {
        title: "Search Page | meet and greet Gatwick airport parking",
      },
      airports,
    },
  };
}
