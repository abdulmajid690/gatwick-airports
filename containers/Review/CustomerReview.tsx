import React from 'react';
import Customer from './Customer';
import Heading from '../../common/Components/Heading/Heading';
import * as C from './Reviews.style';

// import react icon
import {FaStar} from 'react-icons/fa';

const CustomerReview = () => {
  return (
    <C.Container>
      <Heading title="Customer Reviews">
        <FaStar />
      </Heading>
      <div className="customer-container">
        <Customer
          title="Gregor Hannen"
          description="Very smooth! Car collected within 5 minutes of arrival at terminal 1 Manchester and upon arrival, I was several hours earlier than what was on the booking but no problem for them. Dropped car off as left within 15 mins."
        />
        <Customer
          title="Marie Bryson"
          description="On our outward journey, we had no trouble at all and after calling 20 mins before arrival, the driver will be there waiting for us. Extremely low-price service and would definitely use them again. Highly recommended!"
        />
        <Customer
          title="Thomas Parry"
          description="Very helpful, quick and easy to follow instructions. I'm really admired with the sublime service that i got to choose with extensively least cost. After availing, I'm highly satisfied with the parking facility and suggested to benefit the discount!"
        />
        <Customer
          title="John Wyatt"
          description="They were there waiting for the collection of our car and upon arrival back they were there as well.This is what you pay for. Thank you!"
        />
        <Customer
          title="Mr McManus"
          description="Range of deals and very competitive. The company I chose; Sure Parking was efficient & courteous. There to collect the car when I arrived. Quick 5 min handover & there when I got back with no waiting (car covered in snow like some companies)"
        />
        <Customer
          title="Richard"
          description="The whole experience was seamless, from the booking to the drop-off and to the pickup. Everything went perfectly!"
        />
      </div>
    </C.Container>
  );
};

export default CustomerReview;
