import { useForm } from "react-hook-form"

function MyForm(){

  const {register , handleSubmit, formState: {errors}} = useForm()
  const onSubmit = (data) => {
    console.log(data)
  }
  return(
    <>
    <div className="bg-teal-700 flex content-center justify-center w-full h-screen items-center">

      <div className="bg-gray-100 shadow-lg max-w-lg p-5 rounded-2xl">
        <form onSubmit={handleSubmit(onSubmit)}>
          <h1 className="text-center text-3xl font-bold text-gray-900 mb-2">LOGIN</h1>
          <p className="text-center text mb-2">Create an account to enjoy all the services without any ads for free!</p>

          <div className="mt-5">
            <label className="block text-gray-600" htmlFor="name">Enter your mail</label>
            <input {...register("email", {
              required : 'Email is required',
              //pattern : '/^[a-z0._%+-]+@[a-z0._%.-]+\.[a-z]{2,4}$/,'
              //validate : (value) => value.includes("@")
              validate: (value) => {
                if (!value.includes("@")){
                  return "Email must include @";
                }
                return true;
              }

            })} className="border shadow-inner py-2 px-3 text-gray-500 w-full mt-2 rounded-lg"/>
            {errors.email && <div className="text-red-500">{errors.email.message}</div>}
          </div>

          <div className="mb-4">
            <label className="block text-gray-600 mt-5" htmlFor="password">Enter your password</label>
            <input type="password" {...register("password", {
              required : 'Password is required',
              minLength : {
                value: 8,
                message: "Password must have a least 8 characters"
              }
            })} id="password" className="border shadow-inner py-2 px-3 text-gray-500 w-full mt-2 rounded-lg"/>
            {errors.password && <div className="text-red-500">{errors.password.message}</div>}
          </div>

          <div className="mb-4 flex justify-center items-center">
            <button
              type="submit"
              className="bg-teal-700 text-white p-4 rounded-xl">
              LOGIN IN
            </button>
          </div>

          <p className="text-gray-500 text-center mt-3 mx-4 py-2">Already have an account? 
            <a className="text-amber-600 font-bold ml-1" href="#">Signup</a>
          </p>
        </form>
      </div>

    </div>
    </>
  )
}

export default MyForm
