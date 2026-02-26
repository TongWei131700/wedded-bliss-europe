import React from 'react';
import { Image } from 'antd';
import './index.less';

export default function Head() {
  const headLeftGrass = `${process.env.PUBLIC_URL}/home-images/left-vector.png`;
  const headLeftFlower = `${process.env.PUBLIC_URL}/home-images/left-flower.png`;
  const headRightGrass = `${process.env.PUBLIC_URL}/home-images/right-grass.png`;
  const headRightFlower = `${process.env.PUBLIC_URL}/home-images/right-flower.png`;
  const headContent = `${process.env.PUBLIC_URL}/home-images/head-content.svg`;
  return (
    <div className="head">
      <div className="head-left-grass" style={{ backgroundImage: `url(${headLeftGrass})` }}></div>
      <div className="head-left-flower" style={{ backgroundImage: `url(${headLeftFlower})` }}></div>
      <div className="head-right-grass" style={{ backgroundImage: `url(${headRightGrass})` }}></div>
      <div className="head-right-flower" style={{ backgroundImage: `url(${headRightFlower})` }}></div>
      <Image className='head-content' width={552} alt="basic" src={headContent} />
    </div>
  );
}
