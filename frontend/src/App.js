import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Services from "./pages/Services";
import SchedulePickup from "./pages/SchedulePickup";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminLayout from "./pages/Admin/AdminLayout";
import DashboardHome from "./pages/Admin/DashboardHome";
import UsersPage from "./pages/Admin/Users";
import PickupsPage from "./pages/Admin/Pickups";
import Reports from "./pages/Admin/Reports";
import Complaints from "./pages/Admin/Complaints";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProducerLayout from "./pages/Producer/ProducerLayout";
import ProducerDashboard from "./pages/Producer/DashboardHome";
import CreateListing from "./pages/Producer/CreateListing";
import MyListings from "./pages/Producer/MyListings";
import ProducerHistory from "./pages/Producer/History";
import Notifications from "./pages/Producer/Notifications";
import Profile from "./pages/Producer/Profile";

// Transporter imports
import TransporterLayout from "./pages/Transporter/TransporterLayout";
import TransporterDashboard from "./pages/Transporter/Dashboard";
import BrowseJobs from "./pages/Transporter/BrowseJobs";
import MyJobs from "./pages/Transporter/MyJobs";
import Fleet from "./pages/Transporter/Fleet";
import Earnings from "./pages/Transporter/Earnings";
import TransporterHistory from "./pages/Transporter/History";
import TransporterProfile from "./pages/Transporter/Profile";

// Recycler imports
import RecyclerLayout from "./pages/Recycler/RecyclerLayout";
import RecyclerDashboard from "./pages/Recycler/Dashboard";
import BrowseWaste from "./pages/Recycler/BrowseWaste";
import IncomingShipments from "./pages/Recycler/IncomingShipments";
import InventoryManagement from "./pages/Recycler/InventoryManagement";
import RecyclerProfile from "./pages/Recycler/Profile";
import ProcurementHistory from "./pages/Recycler/ProcurementHistory";
import RecyclerReports from "./pages/Recycler/Reports";
import SelectTransporter from "./pages/Recycler/SelectTransporter";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/services" element={<Services />} />
            <Route path="/schedule-pickup" element={<SchedulePickup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route path="/admin" element={
              <ProtectedRoute allowedRole="admin">
                <AdminLayout />
              </ProtectedRoute>
            }>
              <Route index element={<DashboardHome />} />
              <Route path="users" element={<UsersPage />} />
              <Route path="producers" element={<UsersPage roleFilter="producer" />} />
              <Route path="recyclers" element={<UsersPage roleFilter="recycler" />} />
              <Route path="transporters" element={<UsersPage roleFilter="transporter" />} />
              <Route path="pickups" element={<PickupsPage />} />
              <Route path="reports" element={<Reports />} />
              <Route path="complaints" element={<Complaints />} />
            </Route>

            <Route path="/producer" element={
              <ProtectedRoute allowedRole="producer">
                <ProducerLayout />
              </ProtectedRoute>
            }>
              <Route index element={<ProducerDashboard />} />
              <Route path="create" element={<CreateListing />} />
              <Route path="listings" element={<MyListings />} />
              <Route path="history" element={<ProducerHistory />} />
              <Route path="notifications" element={<Notifications />} />
              <Route path="profile" element={<Profile />} />
            </Route>

            <Route path="/transporter" element={
              <ProtectedRoute allowedRole="transporter">
                <TransporterLayout />
              </ProtectedRoute>
            }>
              <Route index element={<TransporterDashboard />} />
              <Route path="browse" element={<BrowseJobs />} />
              <Route path="my-jobs" element={<MyJobs />} />
              <Route path="fleet" element={<Fleet />} />
              <Route path="earnings" element={<Earnings />} />
              <Route path="history" element={<TransporterHistory />} />
              <Route path="profile" element={<TransporterProfile />} />
            </Route>

            <Route path="/recycler" element={
              <ProtectedRoute allowedRole="recycler">
                <RecyclerLayout />
              </ProtectedRoute>
            }>
              <Route index element={<RecyclerDashboard />} />
              <Route path="browse" element={<BrowseWaste />} />
              <Route path="shipments" element={<IncomingShipments />} />
              <Route path="inventory" element={<InventoryManagement />} />
              <Route path="history" element={<ProcurementHistory />} />
              <Route path="reports" element={<RecyclerReports />} />
              <Route path="profile" element={<RecyclerProfile />} />
              <Route path="select-transporter/:id" element={<SelectTransporter />} />
            </Route>
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
