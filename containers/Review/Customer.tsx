import Image from 'next/image';
// react icons
import {FaStar} from 'react-icons/fa';
import * as C from './Reviews.style';

interface CustomerProps {
  title: string;
  description: string;
}

const Customer = ({title, description}: CustomerProps) => {
  return (
    <div className="single-person">
      <div className="head">
        {/* <div className="img">
          <Image
            src={require('../../common/images/review-2.png')}
            width={120}
            height={50}
          />
        </div> */}
        <div className="content">
          <h2>Terminals parking Meet & Greet</h2>
          <p>Meet & Greet Service</p>
          <div className="rating">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
          </div>
        </div>
      </div>
      <div className="body-content">
        <p>{description}</p>
      </div>
      <div className="footer">
        <h3>{title}</h3>
        <p>Reviewed on: 01 April 2022</p>
      </div>
    </div>
  );
};

export default Customer;
