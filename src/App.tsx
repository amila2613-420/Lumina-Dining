/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from '@/pages/Home';
import Menu from '@/pages/Menu';
import Reviews from '@/pages/Reviews';
import Location from '@/pages/Location';
import Book from '@/pages/Book';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/location" element={<Location />} />
        <Route path="/book" element={<Book />} />
      </Routes>
    </Router>
  );
}
