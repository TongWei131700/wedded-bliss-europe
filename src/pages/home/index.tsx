import React from 'react';

import Head from './components/head/index.tsx';
import Card from './components/card/index.tsx';

import './index.less';

export default function IndexPage() {
  const bg = `${process.env.PUBLIC_URL}/ai-wedding.png`;

  return (
    <div className="App">
      <div className="wedding-content">
        <Head />
        <Card />
      </div>
    </div>
  );
}
