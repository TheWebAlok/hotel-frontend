import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import { AuthProvider } from "./AuthContext";

/* Pages */
import Home from "./pages/Home";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

/* Events */
import Events from "./pages/Events/Events";
import AddEvent from "./pages/Events/AddEvent";
import ShowEvent from "./pages/Events/ShowEvent";
import EditEvent from "./pages/Events/EditEvent";

/* Rooms */
import Rooms from "./Rooms/Rooms";
import AllRooms from "./Rooms/AllRooms";
import AddRooms from "./Rooms/AddRooms";
import EditRooms from "./Rooms/EditRooms";

/* Dashboard */
import DashBoard from "./DashBoard/DashBoard";
import AdminLayout from "./DashBoard/AdminLayout";

/* Booking */
import BookingForm from "./Book/BookingForm";
import BookingList from "./Book/BookingList";
import EditBooking from "./Book/EditBooking";

/* Menu */
import Menu from "./Menu/Menu";
import MenuAdd from "./Menu/MenuAdd";
import MenuShow from "./Menu/MenuShow";
import MenuOrder from "./Menu/MenuOrder";
import MenuEdit from "./Menu/MenuEdit";

/* ProtectedRoute & Error */
import ProtectedRoute from "./ProtectedRoute";
import Error from "./pages/Error";

/* Admin Orders */
import AdminOrders from "./DashBoard/AdminOrders";

/* Room Booking */
import RoomBooking from "./Rooms/RoomBooking";

function AppContent() {
  const location = useLocation();
  const hideNavFooter = location.pathname.startsWith("/dashboard");

  return (
    <>
      {!hideNavFooter && <Navbar />}

      <Routes>
        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/events" element={<Events />} />

        {/* Booking */}
        <Route path="/booking-form" element={<BookingForm />} />
        <Route path="/bookings" element={<BookingList />} />
        <Route path="/room-booking" element={<RoomBooking />} />
        <Route path="/edit-booking/:id" element={<EditBooking />} />

        {/* Rooms Management */}
        <Route path="/rooms" element={<Rooms />} />
        <Route
          path="/all-rooms"
          element={
            <ProtectedRoute role="admin">
              <AllRooms />
            </ProtectedRoute>
          }
        />
        <Route
          path="/add-room"
          element={
            <ProtectedRoute role="admin">
              <AddRooms />
            </ProtectedRoute>
          }
        />
        <Route
          path="/edit-room/:id"
          element={
            <ProtectedRoute role="admin">
              <EditRooms />
            </ProtectedRoute>
          }
        />
        <Route
          path="/adminOrder"
          element={
            <ProtectedRoute role="admin">
              <AdminOrders />
            </ProtectedRoute>
          }
        />

        {/* Admin Dashboard Layout */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute role="admin">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashBoard />} />
          <Route path="add-room" element={<AddRooms />} />
          <Route path="menu-add" element={<MenuAdd />} />
          <Route path="menu-show" element={<MenuShow />} />
          <Route path="menu-order" element={<MenuOrder />} />
          <Route path="menu-edit/:id" element={<MenuEdit />} />
          <Route path="users" element={<h2>Users Management</h2>} />

          {/* Event Management */}
          <Route path="add-event" element={<AddEvent />} />
          <Route path="show-event" element={<ShowEvent />} />
          <Route path="edit-event/:id" element={<EditEvent />} />
        </Route>

        {/* Error Pages */}
        <Route
          path="/unauthorized"
          element={<Error message="You are not authorized!" />}
        />
        <Route path="*" element={<Error message="Page not found" />} />
      </Routes>

      {!hideNavFooter && <Footer />}
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
