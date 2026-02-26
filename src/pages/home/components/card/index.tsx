import React from 'react';
import { Image } from 'antd';

import './index.less';

export default function Card() {
  const logoImage = `${process.env.PUBLIC_URL}/home-images/logo.png`;
  return (
    <div className="card">
      <div className="card-content">
        <div className="card-content-top">
          <div className="card-content-top-left">
            <Image width={36} height={36} alt="basic" src={logoImage} />
            <div className="card-content-top-left-text">Wedding</div>
          </div>
          <div className="card-content-top-right"></div>
        </div>
      </div>
    </div>
  );
}
