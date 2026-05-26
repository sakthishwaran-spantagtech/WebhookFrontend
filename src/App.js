import { BrowserRouter, Routes, Route } from "react-router-dom";

import Register from "./pages/Register";

import Login from "./pages/Login";

import Dashboard from "./pages/Dashboard";

import CreateTicket from "./pages/CreateTicket";

import AdminReply from "./pages/AdminReply";

import LiveChat from "./pages/LiveChat";

import Navbar from "./components/Navbar";

import ViewTickets from "./pages/ViewTickets";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {

  return (

    <BrowserRouter>

    <Navbar />

      <Routes>

        <Route
          path="/view-tickets"
          element={<ViewTickets />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/dashboard"
          element={
        <ProtectedRoute>
        <Dashboard />
        </ProtectedRoute>
        }
        />

        <Route
          path="/create-ticket"
          element={<CreateTicket />}
        />

        <Route
          path="/admin-reply"
          element={<AdminReply />}
        />

        <Route
          path="/chat"
          element={<LiveChat />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;