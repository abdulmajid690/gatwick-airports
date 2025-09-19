import React from 'react';
import {HeadingWrapper} from './Heading.styles';

interface HeadingProps {
  title: string;
  children: React.ReactNode;
  description?: string;
}

function Heading({title, children, description}: HeadingProps) {
  return (
    <HeadingWrapper>
      <div className="max-container">
        <div className="info">
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
        <div className="transparent-icon">{children}</div>
      </div>
    </HeadingWrapper>
  );
}

export default Heading;
