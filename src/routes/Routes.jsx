import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AppLayout from '../Components/AppLayout';
import Home from '../pages/Home';
import About from '../pages/About';
import Project from '../pages/Project';
import Sustainability from '../pages/Sustainability';
import Contact from '../pages/Contact';
import News from '../pages/News';
import Careers from '../pages/Careers';
import CGCStory from '../pages/History';
import ProjectDetail from '../pages/ProjectDetail';
import NewsDetail from '../pages/NewsDetail';
import JobListings from '../pages/JobListings';
import JobApplication from '../pages/JobApplication';
import Joshua from '../pages/Joshua';
import Ticket from '../pages/Ticket';
import JoshuaDetail from '../pages/JoshuaDetail';

// Admin imports
import AdminLogin from '../pages/admin/AdminLogin';
import AdminDashboard from '../pages/admin/AdminDashboard';
import CreatePost from '../pages/admin/CreatePost';
import ManagePosts from '../pages/admin/ManagePosts';
import AdminLayout from '../Components/admin/AdminLayout';


const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        {/* Admin Routes - No header/footer */}
        <Route path="/cgc-admin" element={<AdminLogin />} />
        <Route path="/cgc-admin/dashboard" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="create" element={<CreatePost />} />
          <Route path="posts" element={<ManagePosts />} />
        </Route>

        {/* Public Routes */}
        <Route path="/" element={<AppLayout />}>
          <Route index path='/' element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="ticket" element={<Ticket />} />
          <Route path="projects" element={<Project />} />
          <Route path="sustainability" element={<Sustainability />} />
          <Route path="news" element={<News />} />
          <Route path="joshua" element={<Joshua />} />
          <Route path="/joshua/:id" element={<JoshuaDetail />} />
          <Route path="careers" element={<Careers />} />
          <Route path="contact" element={<Contact />} />
          <Route path="history" element={<CGCStory />} />
          <Route path="/JobApplication/:id" element={<JobApplication />} />
          <Route path="/JobListings" element={<JobListings />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/news/:id" element={<NewsDetail />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default AppRoutes;
