import { useState } from "react";
import { useNavigate  } from "react-router-dom";
import { useForm } from "react-hook-form";

function Login(){
    //const { register, handleSubmit, formState: { errors } } = useForm();
    const onSubmit = (data) => {
        console.log(data); 
    };
    const [name , setName] = useState("");
    const [password , setPassword] = useState("");
    const navigate = useNavigate();
    const items ={
        'name' : 'Nicole05',
        'password' : 'Password'
    };

    function handleInputName(event){
        setName(event.target.value);
    } 

    function handleInputPassword(event){
        setPassword(event.target.value);
    } 

    function soumettre (event){
        event.preventDefault();
        if(name && password){
            if(items.name === name && items.password === password){
                localStorage.setItem("name" , name)
                navigate("/product")
            }
            else{
                alert("Name or password is incorrect");
            }
        }
    }
    return(
        <>
        <div className="bg-teal-700 flex content-center justify-center w-full h-screen items-center">
            <div className="bg-gray-100 shadow-lg max-w-lg p-5 rounded-2xl">
                <form  onSubmit={soumettre}>
                    <h1 className="text-center text-3xl font-bold text-gray-900 mb-2">LOGIN</h1>
                    <p className="text-center text mb-2">Create an account to enjoy all the services without any ads for free!</p>

                    <div className="mt-5">
                        <label className="block text-gray-600" htmlFor="name">Enter your name</label>
                        <input value={name} onChange={handleInputName} type='texat' className="border shadow-inner py-2 px-3 text-gray-500 w-full mt-2 rounded-lg"/>
                    </div>

                    <div className="mb-4">
                        <label className="block text-gray-600 mt-5" htmlFor="password">Enter your password</label>
                        <input value={password}  onChange={handleInputPassword} type="password"name="password"id="password"className="border shadow-inner py-2 px-3 text-gray-500 w-full mt-2 rounded-lg"/>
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
export default Login