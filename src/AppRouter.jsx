

import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./app";

// Load admin components only when an admin route is visited.
const AdminLayout = lazy(() => import("./admin/AdminLayout"));
const AdminDashboard = lazy(() => import("./admin/AdminDashboard"));
const AdminSection = lazy(() => import("./admin/AdminSection"));
const AdminLogin = lazy(() => import("./admin/AdminLogin"));
const AdminRoute = lazy(() => import("./admin/AdminRoute"));
const MediaLibrary = lazy(() => import("./admin/MediaLibrary"));
const ProjectsAdmin = lazy(() => import("./admin/projects/ProjectsAdmin"));
const HomeAdmin = lazy(() => import("./admin/HomeAdmin"));
const AboutAdmin = lazy(() => import("./admin/AboutAdmin"));
const SkillsAdmin = lazy(() => import("./admin/SkillsAdmin"));
const ExperienceAdmin = lazy(() => import("./admin/ExperienceAdmin"));
const EducationAdmin = lazy(() => import("./admin/EducationAdmin"));
const CertificationsAdmin = lazy(() => import("./admin/CertificationsAdmin"));
const ContactAdmin = lazy(() => import("./admin/ContactAdmin"));
const NavigationAdmin = lazy(() => import("./admin/NavigationAdmin"));
const FooterAdmin = lazy(() => import("./admin/FooterAdmin"));
const ActivityHistory = lazy(() => import("./admin/ActivityHistory"));

function AppRouter() {
    return (
        <BrowserRouter>
            <Suspense
                fallback={
                    <div className="flex min-h-screen items-center justify-center bg-[#080c14] text-slate-300">
                        Loading...
                    </div>
                }
            >
                <Routes>
                    <Route path="/" element={<App />} />
                    <Route path="/admin/login" element={<AdminLogin />} />

                    <Route
                        path="/admin"
                        element={
                            <AdminRoute>
                                <AdminLayout />
                            </AdminRoute>
                        }
                    >
                        <Route index element={<AdminDashboard />} />
                        <Route path="home" element={<HomeAdmin />} />
                        <Route path="about" element={<AboutAdmin />} />
                        <Route path="skills" element={<SkillsAdmin />} />
                        <Route path="experience" element={<ExperienceAdmin />} />
                        <Route path="projects" element={<ProjectsAdmin />} />
                        <Route path="education" element={<EducationAdmin />} />
                        <Route path="certifications" element={<CertificationsAdmin />} />
                        <Route path="contact" element={<ContactAdmin />} />
                        <Route path="navigation" element={<NavigationAdmin />} />
                        <Route path="footer" element={<FooterAdmin />} />
                        <Route path="media" element={<MediaLibrary />} />
                        <Route path="activity" element={<ActivityHistory />} />
                        <Route path="settings" element={<AdminSection />} />
                    </Route>
                </Routes>
            </Suspense>
        </BrowserRouter>
    );
}

export default AppRouter;
