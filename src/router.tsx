import { createBrowserRouter } from 'react-router-dom'
import Layout from './layout/Layout'
import Home from './pages/Home'
import CategoryPage from './pages/CategoryPage'
import ArticlePage from './pages/ArticlePage'
import GalleryPage from './pages/GalleryPage'
import GalleryItemPage from './pages/GalleryItemPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import SearchPage from './pages/SearchPage'
import NewsPage from './pages/NewsPage'
import StructurePage from './pages/StructurePage'
import HerdPage from './pages/HerdPage'
import HerdSectionPage from './pages/HerdSectionPage'
import NotFoundPage from './pages/NotFoundPage'

export const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <Layout />,
      children: [
        { index: true, element: <Home /> },
        { path: 'sobre', element: <AboutPage /> },
        { path: 'contato', element: <ContactPage /> },
        { path: 'pesquisa', element: <SearchPage /> },
        { path: 'noticias', element: <NewsPage /> },
        { path: 'noticias/:slug', element: <ArticlePage /> },
        { path: 'galeria', element: <GalleryPage /> },
        { path: 'galeria/:slug', element: <GalleryItemPage /> },
        { path: 'estrutura', element: <StructurePage /> },
        { path: 'rebanho', element: <HerdPage /> },
        { path: 'rebanho/:seg', element: <HerdSectionPage /> },
        { path: 'rebanho/:seg/:slug', element: <HerdSectionPage /> },
        { path: 'vendas', element: <CategoryPage forcedSlug="vendas" /> },
        { path: ':category', element: <CategoryPage /> },
        { path: '*', element: <NotFoundPage /> },
      ],
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
    future: {
      v7_relativeSplatPath: true,
      v7_fetcherPersist: true,
      v7_normalizeFormMethod: true,
      v7_partialHydration: true,
      v7_skipActionErrorRevalidation: true,
    },
  },
)
