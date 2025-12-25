import { useNavigate } from "react-router";

export default function Layout() {
  const navigate = useNavigate();
  return (
    <>
      <div className="bg-[#F7F8F9] max-w-93.75 h-screen mx-auto flex flex-col justify-end">
        <div className="flex flex-col gap-5 mx-5 my-5">
          <h1 className="text-[1.75rem] w-[70%]">Welcome to PopX</h1>
          <p className="text-[18px] text-[#1D2226] opacity-60 w-[70%]">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>
          <button
            onClick={() => navigate("/signup")}
            className="bg-[#6C25FF] opacity-100 cursor-pointer rounded-md text-[#ffffff] text-base sm:text-[17px] py-3"
          >
            Create Account
          </button>
          <button
            onClick={() => navigate("/signin")}
            className="bg-[#6C25FF4B] opacity-100 cursor-pointer text-[#1D2226] text-base text-center sm:text-[17px] rounded-md py-3"
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </>
  );
}
