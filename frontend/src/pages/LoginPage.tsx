import { useState, type ChangeEvent } from "react";
import { loginUser } from "../api/api";
import type { LoginFormData } from "../types/authTypes";
import { AxiosError } from "axios";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<LoginFormData>({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const {login} = useAuth();


  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    try {
      const user = await loginUser(formData);
      login(user.user, user.accessToken);

      navigate('/profile');

    } catch (error) {
      if (error instanceof AxiosError) {
        console.log("Login failed");
        setError(error.response?.data?.error);
        setTimeout(()=> {
          setError("");
        },1500)
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="h-screen bg-gray-700 flex justify-center items-center">
      <div className="bg-white min-w-90 rounded-md p-5 text-center shadow-2xl">
        <h2 className="text-xl font-bold mb-3">Login</h2>
        {error && (
          <div className="py-4 bg-red-400 mb-2 rounded-lg  text-white font-bold/80">
            {error}
          </div>
        )}
        <div>
          <form onSubmit={handleSubmit}>
            <input
              className="w-full p-2 border border-gray-200 rounded-md mb-3"
              type="text"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
            />
            <input
              className="w-full p-2 border border-gray-200 rounded-md mb-3"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
            />
            <input
              className="w-full bg-blue-700 color-white py-2 text-white rounded-md hover:cursor-pointer hover:bg-blue-700/80"
              type="submit"
              value={!loading ? "Sign In" : "Signing in.."}
            />
          </form>
        </div>
      </div>
    </section>
  );
};

export default LoginPage;
