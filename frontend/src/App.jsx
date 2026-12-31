
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Home from "./pages/Home";
import About from "./pages/about";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Categories from "./pages/Categories";
import CategoryFreelancers from "./pages/CategoryFreelancers";
import Contact from "./pages/Contact";
import FindTalent from "./pages/FindTalent";
import FindWork from "./pages/FindWork";

import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import ProjectDetails from "./pages/ProjectDetails";
import PostProject from "./pages/PostProject";
import MyProjects from "./pages/MyProjects";
import ViewProposals from "./pages/ViewProposals";
import MyProposals from "./pages/MyProposals";

import MyProfile from "./pages/MyProfile";
import FreelancerProfile from "./pages/FreelancerProfile";
import GiveReview from "./pages/GiveReview";
import Reviews from "./pages/Reviews";

import AdminDashboard from "./pages/AdminDashboard";
import ManageUsers from "./pages/ManageUsers";
import ManageProjects from "./pages/ManageProjects";
import ManageProposals from "./pages/ManageProposals";
import ManageReviews from "./pages/ManageReviews";

function App() {
    return (
        <BrowserRouter>

            <Navbar />

            <Routes>

                {/* PUBLIC ROUTES */}

                <Route path="/" element={<Home />} />

                <Route path="/about" element={<About />} />

                <Route path="/contact" element={<Contact />} />

                <Route path="/categories" element={<Categories />} />

                <Route
                    path="/category/:category"
                    element={<CategoryFreelancers />}
                />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                {/* FIND TALENT - PUBLIC ACCESS */}

                <Route
                    path="/find-talent"
                    element={<FindTalent />}
                />

                {/* FIND WORK - PUBLIC ACCESS */}
<Route
    path="/find-work"
    element={<FindWork />}
/>
                {/* CLIENT AND FREELANCER DASHBOARD */}

                <Route element={
                    <ProtectedRoute
                        allowedRoles={["client", "freelancer"]}
                    />
                }>
                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />
                </Route>


                {/* CLIENT ROUTES */}

                <Route element={
                    <ProtectedRoute allowedRoles={["client"]} />
                }>

                    <Route
                        path="/post-project"
                        element={<PostProject />}
                    />

                    <Route
                        path="/my-projects"
                        element={<MyProjects />}
                    />

                    <Route
                        path="/view-proposals/:projectId"
                        element={<ViewProposals />}
                    />

                    <Route
                        path="/give-review/:projectId"
                        element={<GiveReview />}
                    />

                </Route>


                {/* FREELANCER ROUTES */}

                <Route element={
                    <ProtectedRoute allowedRoles={["freelancer"]} />
                }>

                    <Route
                        path="/my-profile"
                        element={<MyProfile />}
                    />

                    <Route
                        path="/my-proposals"
                        element={<MyProposals />}
                    />

                </Route>


                {/* ADMIN ROUTES */}

                <Route element={
                    <ProtectedRoute allowedRoles={["admin"]} />
                }>

                    <Route
                        path="/admin-dashboard"
                        element={<AdminDashboard />}
                    />

                    <Route
                        path="/admin/users"
                        element={<ManageUsers />}
                    />

                    <Route
                        path="/admin/projects"
                        element={<ManageProjects />}
                    />

                    <Route
                        path="/admin/proposals"
                        element={<ManageProposals />}
                    />

                    <Route
                        path="/admin/reviews"
                        element={<ManageReviews />}
                    />

                </Route>


                {/* FREELANCER PROFILE - LOGIN REQUIRED */}

                <Route element={
                    <ProtectedRoute
                        allowedRoles={["client", "freelancer", "admin"]}
                    />
                }>

                    <Route
                        path="/freelancer/:id"
                        element={<FreelancerProfile />}
                    />

                </Route>


                {/* CLIENT AND FREELANCER COMMON ROUTES */}

                <Route element={
                    <ProtectedRoute
                        allowedRoles={["client", "freelancer"]}
                    />
                }>

                    <Route
                        path="/projects"
                        element={<Projects />}
                    />

                    <Route
                        path="/project-details/:id"
                        element={<ProjectDetails />}
                    />

                    <Route
                        path="/reviews/:userId"
                        element={<Reviews />}
                    />

                </Route>

            </Routes>

            <Footer />

        </BrowserRouter>
    );
}

export default App;
