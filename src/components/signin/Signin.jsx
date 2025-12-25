import FloatingInput from "../floatingInput/FloatingInput";

export default function Signin() {
  return (
    <>
      <div className="bg-[#F7F8F9] max-w-93.75 h-screen mx-auto flex flex-col justify-start">
        <div className="flex flex-col gap-5 mx-5 my-5">
          <h1 className="text-[1.75rem] sm:text-[36px] w-[70%]">
            Signin to your PopX account
          </h1>
          <p className="text-[18px] text-[#1D2226] opacity-60 w-[70%]">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
          </p>
          <form>
            <div className="w-full max-w-sm">
              <FloatingInput
                label="Email Address"
                type="email"
                placeholder="Enter email address"
                valueOfInput={""}
                readValue={false}
              />

              <FloatingInput
                label="Password"
                type="password"
                placeholder="Enter password"
                valueOfInput={""}
                readValue={false}
              />
            </div>
            <button className="bg-[#6C25FF4B] opacity-100 cursor-pointer text-[#1D2226] text-base text-center sm:text-[17px] rounded-md py-3 w-full">
              Login
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
