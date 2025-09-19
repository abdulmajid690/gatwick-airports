import React, { useState, useEffect } from 'react';
import CustomerDashboard from '../containers/CustomerDashboard/CustomerDashboard';
import fetchAirport from '../common/libs/fetchAirports';
import apiUrl from '../common/config/apiUrl';
import { AirportObject } from '../common/Components/SelectAirport/airports';
import Loader from '@/common/Components/Loader/Loader';

interface CustomerProps {
  airports: AirportObject[];
}

export default function Customer({ airports }: CustomerProps) {
  const [isLoading, setIsLoading] = useState(true); // State for loading

  useEffect(() => {
    async function fetchData() {
      try {
        const fetchedAirports = await fetchAirport(apiUrl);
        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching data:', error);
      
        setIsLoading(false); 
      }
    }

    fetchData();
  }, []);

  return (
    <>
      {isLoading ? ( 
        <div className="loader-container">
          <Loader />
        </div>
      ) : (
        <CustomerDashboard airports={airports} />
      )}
    </>
  );
}
export async function getServerSideProps() {
  const airports = await fetchAirport(apiUrl);

  return {
    props: {
      airports,
    },
  };
}
