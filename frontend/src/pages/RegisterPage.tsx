import { useState, type ChangeEvent } from "react";

type FormData = {
    email:string;
    password:string;
}

const RegisterPage = () => {
  
  const [formData, setFormData] = useState<FormData>({
    email:"",
    password:""
  });
  
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const {name,value} = event.target;

    setFormData((prev) => ({
        ...prev,
        [name]: value
    }));
  }

  const handleSubmit = async () => {

  }

  return (
    <section className="h-screen bg-gray-700 flex justify-center items-center">
      <div className="bg-white min-w-90 rounded-md p-5 text-center shadow-2xl">
        <h2 className="text-xl font-bold mb-3">Register</h2>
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
              value="Sign Up" />
          </form>
        </div>
      </div>
    </section>
  );
};

export default RegisterPage;
