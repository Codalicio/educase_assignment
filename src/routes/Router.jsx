import { BrowserRouter, Routes, Route } from "react-router";
import Signin from "../components/signin/Signin.jsx";
import Signup from "../components/signup/Signup.jsx";
import Layout from "../components/Layout.jsx";

export default function Router() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/signin" element={<Signin />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
