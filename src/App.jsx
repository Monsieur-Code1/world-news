import React from 'react';
import CardSlider from './components/CardSilder';
import { Routes, Route } from 'react-router-dom';
import DetailsCard from './components/DetailsCard';

export default function App() {
  return (
    <div style={{ background: 'black' }}>
      <Routes>
        <Route path='/' element={<CardSlider />} />
        <Route path='/CardDetails/:postId' element={<DetailsCard />} />
      </Routes>
    </div>
  );
}
