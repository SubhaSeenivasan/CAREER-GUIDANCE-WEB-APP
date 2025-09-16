import PropTypes from "prop-types"; // Import PropTypes
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const authToken = localStorage.getItem("token");

  if (!authToken) {
    return <Navigate to="/login" replace />; // Redirect if not authenticated
  }

  return children; // Render the protected component
};

// Define PropTypes for the component
ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired, // `children` must be a React node and is required
};

export default ProtectedRoute;
