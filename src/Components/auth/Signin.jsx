import { use, useState, } from "react";
import { motion } from "framer-motion";
import { FcGoogle } from "react-icons/fc";
import { FaApple, FaGithub, FaFacebook } from "react-icons/fa";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { Link } from "react-router";
import { AuthContext } from "../context/AuthContext";
import Swal from "sweetalert2";

export default function SignInForm() {
    const [showPassword, setShowPassword] = useState(false);
    const { userInfo } = use(AuthContext);
    const { signinUser } = userInfo;
    console.log(userInfo);
    const handleSignInUser = (e) => {
        e.preventDefault();
        const form = e.target;
        const fromData = new FormData(form);

        const { email, password, ...restInfo } = Object.fromEntries(fromData.entries());



        // const email = fromData.get('email');
        // const password = fromData.get('password');
        // const  = fromData.get('');
        console.log(email, password,);

        signinUser(email, password)
            .then(result => {
                console.log(result.user);

                const signinInfo = {
                    ...restInfo, email
                    , lastSignInTime: result.user?.metadata?.lastSignInTime
                };

                fetch(`http://localhost:5000/users`, {
                    method: 'PATCH',
                    headers: {
                        'content-type': 'application/json'
                    },
                    body: JSON.stringify(signinInfo)
                })
                    .then(res => res.json())
                    .then(data => {
                        console.log('updated data after patch', data);

                        if (data.modifiedCount > 0) {
                            Swal.fire({
                                title: 'Congratulation!',
                                text: 'You have signed in successfully.',
                                icon: 'success',
                                timer: 1500
                            });
                            form.reset();
                        }
                    })

            })
            .catch(error => {
                console.log(error);
            })
    };

    return (
        <div className="flex justify-center items-center min-h-[90vh] ">
            <form onSubmit={handleSignInUser}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="card w-full max-w-2xl shadow-2xl bg-base-100"
                >
                    <div className="card-body space-y-4">
                        <motion.h2
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-3xl font-extrabold text-center"
                        >
                            Welcome Back 👋
                        </motion.h2>
                        <p className="text-center text-sm opacity-70 mb-4">
                            Sign in to continue your journey ✨
                        </p>

                        {/* Social Buttons */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.3 }}
                            className="grid grid-cols-2 md:grid-cols-4 gap-3"
                        >
                            <button className="btn btn-outline hover:btn-accent flex items-center gap-2">
                                <FcGoogle className="text-xl" /> Google
                            </button>
                            <button className="btn btn-outline hover:btn-accent flex items-center gap-2">
                                <FaApple className="text-xl" /> Apple
                            </button>
                            <button className="btn btn-outline hover:btn-accent flex items-center gap-2 col-span-1">
                                <FaGithub className="text-xl" /> GitHub
                            </button>
                            <button className="btn btn-outline hover:btn-accent flex items-center gap-2 col-span-1">
                                <FaFacebook className="text-xl text-blue-500" /> Facebook
                            </button>
                        </motion.div>

                        <div className="divider">or sign in with</div>

                        {/* Email */}
                        <label className="form-control w-full">
                            <div className="text-left py-4">
                                <span className="label-text font-semibold text-left">Email</span>
                            </div>
                            <input
                                type="email"
                                name="email"
                                placeholder="name@company.com"
                                className="input input-bordered w-full focus:input-accent"
                            />
                        </label>

                        {/* Password */}
                        <label className="form-control w-full">
                            <div className="text-left py-4">
                                <span className="label-text font-semibold text-left">Password</span>
                            </div>
                            <div className="relative">
                                <input
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    placeholder="••••••••"
                                    className="input input-bordered w-full pr-10 focus:input-accent"
                                />
                                <button
                                    type="button"
                                    className="absolute z-10 right-3 top-1/2 -translate-y-1/2 text-xl text-gray-400 hover:text-accent"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
                                </button>
                            </div>
                        </label>

                        {/* Remember me + Forgot password */}
                        <div className="flex justify-between items-center text-sm mt-2">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" className="checkbox checkbox-accent checkbox-sm" />
                                <span>Remember me</span>
                            </label>
                            <a className="link link-accent link-hover font-semibold">
                                Forgot password?
                            </a>
                        </div>

                        {/* Submit */}
                        <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            className="btn btn-accent w-full font-bold text-base-100 mt-4"
                        >
                            Sign In
                        </motion.button>

                        <p className="text-center text-sm mt-3">
                            Don’t have an account?{" "}
                            <Link to={'/auth/signup'} className="link link-accent link-hover font-semibold">Create here</Link>
                        </p>
                    </div>
                </motion.div>
            </form>
        </div>
    );
}
