import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./common/Navbar";
import Hero from "./common/Hero";
import Userlayouts from "./layouts/Userlayouts";
import Gallary from "./common/Gallary";
import Login from "./common/Login";
import Registration from "./common/Registraton";
import Profile from "./common/Profile";
import { useEffect } from "react";
import Cart from "./common/Cart";

function App() {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser?.id) {
      fetch(`http://localhost:5000/users/${storedUser.id}`)
        .then((res) => res.json())
        .then((data) => {
          setUser(data);
          localStorage.setItem("user", JSON.stringify(data)); // update storage
        })
        .catch((err) => console.error("User refresh failed:", err));
    }
  }, []);

  return (
    <>
      <Routes>
        <Route path="/" element={<Userlayouts />}>
          <Route index element={<Hero />} />
          <Route path="/gallery" element={<Gallary />} />
          <Route path="/artists" element={<div>Artists Page</div>} />
          <Route path="/events" element={<div>Events Page</div>} />
          <Route path="/cart" element={<Cart/>}></Route>
          <Route path="/register" element={<Registration />} />

         
          <Route path="/login" element={<Login onLogin={(u) => setUser(u)} />} />

          
          <Route
            path="/profile"
            element={user ? <Profile /> : <Navigate to="/login" replace />}
          />

          <Route
            path="*"
            element={<Navigate to={user ? "/profile" : "/login"} replace />}
          />
        </Route>

        
      </Routes>
    </>
  );
}

export default App;
