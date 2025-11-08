import { use, useState } from "react";
import { motion } from "framer-motion";
import { FcGoogle } from "react-icons/fc";
import { FaApple, FaGithub, FaFacebook } from "react-icons/fa";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { Link } from "react-router";
import { AuthContext } from "../context/AuthContext";
import Swal from "sweetalert2";

export default function SignupForm() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const { userInfo } = use(AuthContext);
    const { createUser } = userInfo;
    console.log(userInfo);

    // handle create user with email and password
    const handleCreateUser = (e) => {
        e.preventDefault();
        const form = e.target;
        const fromData = new FormData(form);

        const { email, password, confirmPassword, ...restInfo } = Object.fromEntries(fromData.entries());



        // const email = fromData.get('email');
        // const password = fromData.get('password');
        // const confirmPassword = fromData.get('confirmPassword');
        console.log(email, password, confirmPassword,);

        createUser(email, password)
            .then(result => {
                console.log(result.user);

                const userInfo = {
                    ...restInfo, email, creationTime: result.user?.metadata?.creationTime
                    , lastSignInTime: result.user?.metadata?.lastSignInTime
                };

                fetch('http://localhost:5000/users', {
                    method: 'POST',
                    headers: {
                        'content-type': 'application/json'
                    },
                    body: JSON.stringify(userInfo)
                })
                    .then(res => res.json())
                    .then(data => {
                        console.log(data);
                        if (data.insertedId) {
                            form.reset();
                            Swal.fire({
                                position: "center",
                                icon: "success",
                                title: "Your account has been created successfully",
                                showConfirmButton: false,
                                timer: 1500
                            });
                        }
                    })

            })
            .catch(error => {
                console.log(error);
            })
    };


    return (
        <div className=" flex justify-center items-center min-h-[90vh]  p-6">
            <form className=" " onSubmit={handleCreateUser}>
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
                            Create Your Account
                        </motion.h2>
                        <p className="text-center text-sm opacity-70 mb-4">
                            Start your journey with us today 🚀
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

                        <div className="divider">or continue with</div>

                        {/* Name */}
                        <label className="form-control w-full">
                            <div className="text-left py-4">
                                <span className="label-text font-semibold text-left">Name</span>
                            </div>
                            <input
                                type="text"
                                name="name"
                                placeholder="Full name"
                                className="input input-bordered w-full focus:input-accent"
                            />
                        </label>


                        {/* phone */}
                        <label className="form-control w-full">
                            <div className="text-left py-4">
                                <span className="label-text font-semibold text-left">Phone Number</span>
                            </div>
                            <input
                                type="number"
                                name="phone"
                                placeholder="Full name"
                                className="input input-bordered w-full focus:input-accent"
                            />
                        </label>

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
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="••••••••"
                                    className="input input-bordered w-full pr-10 focus:input-accent"
                                />
                                <button
                                    type="button"
                                    className="z-10 absolute right-3 top-1/2 -translate-y-1/2 text-xl text-gray-400 hover:text-accent"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
                                </button>
                            </div>
                        </label>

                        {/* Confirm Password */}
                        <label className="form-control w-full">
                            <div className="text-left py-4">
                                <span className="label-text font-semibold text-left">Confirm Password</span>
                            </div>
                            <div className="relative">
                                <input
                                    type={showConfirm ? "text" : "password"}
                                    name="confirmPassword"
                                    placeholder="••••••••"
                                    className="input input-bordered w-full pr-10 focus:input-accent"
                                />
                                <button type="button"
                                    className="absolute z-10 right-3 top-1/2 -translate-y-1/2 text-xl text-gray-400 hover:text-accent"
                                    onClick={() => setShowConfirm(!showConfirm)}
                                >
                                    {showConfirm ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
                                </button>
                            </div>
                        </label>

                        {/* Terms */}
                        <label className="label cursor-pointer">
                            <input type="checkbox" className="checkbox checkbox-accent mr-2" />
                            <span className="label-text text-sm">
                                I agree to the <a className="link link-hover link-accent">Terms</a> &
                                <a className="link link-hover link-accent"> Privacy Policy</a>.
                            </span>
                        </label>

                        {/* Submit */}
                        <motion.button
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            className="btn btn-accent w-full font-bold text-base-100 mt-2"
                        >
                            Sign Up
                        </motion.button>
                        <p className="text-center text-sm mt-3">
                            Already have an account?{" "}
                            <Link to={'/auth/signin'} className="link link-accent link-hover font-semibold">Signin here</Link>
                        </p>
                    </div>
                </motion.div>
            </form>
        </div>
    );
}
