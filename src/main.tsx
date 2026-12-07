import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import { AboutPage, AperPage, CityPage, DeptPage, EtudePage, NotFound, ParticuliersPage, SectorPage, SitemapPage, SolutionPage, ZonesPage } from './pages/Pages'
import './styles.css'

createRoot(document.getElementById('root')!).render(<StrictMode><BrowserRouter><Routes>
  <Route element={<Layout />}>
    <Route index element={<Home />} />
    <Route path="solutions/:slug" element={<SolutionPage />} />
    <Route path="secteurs/:slug" element={<SectorPage />} />
    <Route path="zones-intervention" element={<ZonesPage />} />
    <Route path="zones-intervention/:dept" element={<DeptPage />} />
    <Route path="zones-intervention/:dept/:city" element={<CityPage />} />
    <Route path="etude" element={<EtudePage />} />
    <Route path="a-propos" element={<AboutPage />} />
    <Route path="ressources/loi-aper-solarisation-parkings" element={<AperPage />} />
    <Route path="particuliers" element={<ParticuliersPage />} />
    <Route path="plan-du-site" element={<SitemapPage />} />
    <Route path="*" element={<NotFound />} />
  </Route>
</Routes></BrowserRouter></StrictMode>)
