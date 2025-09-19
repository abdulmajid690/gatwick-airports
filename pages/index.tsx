import fetchAirport from "../common/libs/fetchAirports";
import apiUrl from "../common/config/apiUrl";
import { AirportsObject } from "../common/@types/airport";
import Search from "@/containers/index/Search/Search";
import FindBestParking from "@/containers/index/FindBestParking/FindBestParking";
import Features from "@/containers/index/Features/Features";
import Terminal from "@/containers/index/Terminal/Terminal";
import Seo from "@/common/Components/Seo/Seo";

interface HomeProps {
  airports: AirportsObject[];
  seo: Record<string, string>;
}

export default function Home({ airports, seo }: HomeProps) {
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
        top="Meet and Greet"
        mid="Gatwick"
        end="Airport Parking"
        description="When your decision to fly out of the country is final, you need to turn your plan into action."
      />
      <FindBestParking />
      <Features />
      <Terminal />
    </>
  );
}

export async function getServerSideProps() {
  const airports = await fetchAirport(apiUrl);

  return {
    props: {
      seo: {
        title: "Meet and Greet Gatwick Airport Parking | Gatwick Airport",
        keywords:
          "Gatwick airport meet and greet parking, Gatwick meet and greet parking north terminal, Gatwick parking south terminal meet and greet, cheap meet and greet parking Gatwick",
        description:
          "Meet and Greet Gatwick Airport Parking is the easiest, most convenient way to park, with no transfers and no fees. Easy, reliable and low cost. Book now!!",
      },
      airports,
    },
  };
}
