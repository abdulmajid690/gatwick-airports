import React from "react";
import SearchForm from "@/common/Components/SearchForm/SearchForm";
import FormIntro from "./FormIntro";
import { AirportsObject } from "@/common/@types/airport";

interface SearchProps {
  airports: AirportsObject[];
  refer: string;
  top?: string;
  mid?: string;
  end?: string;
  description?: string;
  defaultAirport: string;
}

const Search = ({
  airports,
  refer,
  top,
  mid,
  end,
  description,
  defaultAirport,
}: SearchProps) => {
  return (
    <div className="hero-container bg-[url('/banner.png')] bg-cover">
    <div className="hero-wrapper max-w-[1280px] grid md:grid-cols-[43%_52%] grid-cols-1 gap-x-[60px] mx-auto md:px-10 px-5 md:pt-10 pt-5 md:pb-[100px] py-5">
      <SearchForm
        airports={airports}
        refer={refer}
        defaultAirport={defaultAirport}
      />
      <FormIntro top={top} mid={mid} end={end} description={description} />
    </div>
    </div>
  );
};

export default Search;
