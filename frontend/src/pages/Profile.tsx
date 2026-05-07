import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { logoutUser } from "../api/api";
import { useState } from "react";

const Profile = () => {
  const { user, loading, logout } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  if (loading) return <h1>Loading...</h1>;
  if (!user) return <Navigate to="/login" replace />;

  const { id, email } = user;

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    try {
      await logoutUser();
      logout();
      navigate('/login');
    } catch {
      console.log("Somethin wen't wrong");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <section className="bg-gray-700 h-screen flex flex-col justify-center items-center">
      <h1 className="text-white text-5xl">Welcome User</h1>
      <div className="text-white py-5 text-center">
        <h3>Id: {id}</h3>
        <h3>Email: {email}</h3>
        <form onSubmit={handleSubmit}>
          <input
            className="bg-black text-white rounded-lg py-3 my-5 w-full"
            type="submit"
            value={!isLoading ? "Log Out" : "Logging Out..."}
          />
        </form>
      </div>
    </section>
  );
};

export default Profile;
