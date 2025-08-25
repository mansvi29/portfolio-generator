import { useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "../lib/supabase";
import { LogIn } from "lucide-react";
import { useNavigate } from "react-router-dom"; // ✅ import navigate

async function saveUserToDB(user) {
  const { data, error } = await supabase
    .from("personal_details")
    .upsert([
      {
        user_id: user.id,
        name: user.user_metadata?.name || "Unnamed User",
        email: user.email,
      },
    ]);

  if (error) {
    console.error("Error saving user to DB:", error.message);
  } else {
    console.log("User saved to DB:", data);
  }
}

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate(); // ✅ initialize navigate

  const handleLogin = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.error("Login error:", error.message);
      alert(error.message);
      return;
    }

    console.log("Logged in user:", data.user);
    await saveUserToDB(data.user);

    // ✅ redirect after successful login
    navigate("/dashboard"); 
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await handleLogin(email, password);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-blue-500 to-purple-600">
      {/* App Title */}
      <h1 className="text-4xl font-extrabold text-white mb-8 drop-shadow-lg">
        Portfolio Generator
      </h1>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white p-8 rounded-2xl shadow-2xl w-[400px]"
      >
        {/* Header */}
        <div className="flex items-center justify-center mb-6">
          <LogIn className="w-8 h-8 text-blue-500 mr-2" />
          <h2 className="text-3xl font-extrabold text-gray-800">Welcome Back</h2>
        </div>

        <p className="text-center text-gray-500 mb-6">
          Login to access your portfolio
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 transition"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold p-3 rounded-xl shadow-md hover:shadow-lg transition"
          >
            Login
          </motion.button>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-500 text-sm mt-6">
          Don’t have an account?{" "}
          <a href="/signup" className="text-blue-600 font-medium hover:underline">
            Sign up
          </a>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;


// import { useNavigate } from "react-router-dom";
// import { supabase } from "../lib/supabase";

// const Login = () => {
//   const navigate = useNavigate();

//   async function handleLogin(email, password) {
//     const { data, error } = await supabase.auth.signInWithPassword({
//       email,
//       password,
//     });

//     if (error) {
//       console.error("Login error:", error.message);
//       return;
//     }

//     console.log("Logged in user:", data.user);

//     // Save user details into personal_details table
//     await saveUserToDB(data.user);

//     // Redirect to dashboard after login
//     navigate("/dashboard");
//   }

//   async function saveUserToDB(user) {
//     const { error } = await supabase.from("personal_details").upsert([
//       {
//         id: user.id, // use user_id if that's your column name
//         name: user.user_metadata?.name || "Unnamed User",
//         email: user.email,
//       },
//     ]);

//     if (error) {
//       console.error("Error saving user:", error.message);
//     } else {
//       console.log("User saved to DB");
//     }
//   }

//   return <div>Login Page</div>;
// };

// export default Login;





