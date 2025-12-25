import FloatingInput from "../floatingInput/FloatingInput";

export default function Signup() {
  return (
    <>
      <div className="bg-[#F7F8F9] max-w-93.75 h-screen mx-auto flex flex-col">
        <div className="flex flex-col gap-5 mx-5 my-5">
          <h1 className="text-[1.75rem] sm:text-[36px] w-[70%]">
            Create your PopX account
          </h1>
          <form>
            <div className="w-full max-w-sm">
              <FloatingInput
                label="Full Name"
                type="text"
                placeholder=""
                valueOfInput={"Marry Doe"}
              />
              <FloatingInput
                label="Phone number"
                type="text"
                placeholder=""
                valueOfInput={"Marry Doe"}
              />
              <FloatingInput
                label="Email address"
                type="text"
                placeholder=""
                valueOfInput={"Marry Doe"}
              />
              <FloatingInput
                label="Password"
                type="text"
                placeholder=""
                valueOfInput={"Marry Doe"}
              />
              <FloatingInput
                label="Company name"
                type="text"
                placeholder=""
                valueOfInput={"Marry Doe"}
              />
            </div>
            <div>
              <label htmlFor="agency">Are you an Agency?</label>
              <div className="mt-3">
                <input type="radio" name="business" id="yes" defaultChecked />
                <label className="mr-10 ml-3" htmlFor="yes">
                  Yes
                </label>
                <input type="radio" name="business" id="no" />
                <label className="ml-3" htmlFor="no">
                  No
                </label>
              </div>
            </div>
            <div className="h-[10vh] flex flex-col justify-end">
              <button
                className="bg-[#6C25FF] text-[#FFFFFF] opacity-100 cursor-pointer text-base text-center sm:text-[17px] rounded-md py-3 w-full"
                type="submit"
              >
                Create Account
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
