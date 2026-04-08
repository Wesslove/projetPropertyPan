import * as React from 'react';
import { IPropertyPaneDemoProps } from './IPropertyPaneDemoProps';

const PropertyPaneDemo: React.FC<IPropertyPaneDemoProps> = ({ title, showEmail, context }) => {

  const userEmail = context?.pageContext?.user?.email;
  return (
    <div>
      <h1>{title}</h1>
      {showEmail && <p>Show Email: {userEmail}</p>}

    </div>
  );
};

export default PropertyPaneDemo;