'use client';
import { Eye, EyeOff, LogIn } from "lucide-react";
import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import { BsTelephone } from "react-icons/bs";
import { CiSearch } from "react-icons/ci";
import { MdKeyboardArrowDown } from "react-icons/md";
import { FaBars } from "react-icons/fa6";
import { IoMdPhonePortrait } from 'react-icons/io';
import { ImCross } from 'react-icons/im';
import { signInWithPopup, signOut } from "firebase/auth";
import { auth, provider } from "./firebase";

const Navbar = () => {
  const [popup, setPopup] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [loggedInUser, setLoggedInUser] = useState("");

  useEffect(() => {
    const currentUser = JSON.parse(
      localStorage.getItem("currentUser")
    );

    if (currentUser) {
      setLoggedInUser(currentUser.name);
      setIsLogin(true);
    }
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    localStorage.removeItem("currentUser");
    setLoggedInUser("");
    setIsLogin(false);
    setLoggedInUser("");
  };


  return (

    <nav className='bg-white text-black'>
      {popup && <LoginModal popup={setPopup} setLoggedInUser={setLoggedInUser} isLogin={isLogin} setIsLogin={setIsLogin} />}

      {/* upper */}
      <div className='flex justify-between items-center px-60 py-5 h-7 max-[915px]:hidden'>
        <div></div>
        <div className='flex items-center text-[0.8rem] gap-5'>
          <BsTelephone /> <span className='text-gray-400'>022-48934191</span>
          <Link className='text-gray-400' href='/'>Travel Agent? Join Us</Link>
          <div className='text-pink-500 font-bold'>

            {loggedInUser ? (
              <div className="flex items-center gap-3">
                <span className="text-pink-500 font-bold">
                  Hello, {loggedInUser}
                </span>

                <button
                  onClick={handleLogout}
                  className="px-3 py-1 bg-red-500 text-white rounded"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => setPopup(true)}
                className="text-pink-500 font-bold"
              >
                Log in/Sign up
              </button>
            )}
            {/* <button onClick={() => setPopup(true)}>{isLogin ? 'Hello ,' + loggedInUser : "Log in/Sign up"}</button> */}
          </div>
        </div>
      </div>
      <hr className='text-gray-200' />
      {/* Lower  */}
      <div className='flex justify-between items-center gap-3 h-20 px-50 py-5 max-[1111px]:px-5'>
        {/* logo */}
        <div><img src="https://www.holidify.com/res/images/icons/holidify-logo.svg" alt="" /></div>
        {/* search  */}
        <div className="relative  w-full max-w-md">
          <CiSearch
            size={20}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-pink-400"
          />

          <input
            type="text"
            placeholder="Search for places to visit"
            className="w-full px-10 py-3 border border-gray-300 bg-gray-200 rounded-full outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />
        </div>
        {/* dropdown */}
        <div className='flex items-center gap-5 max-[840px]:hidden'>
          <ul className="flex items-center gap-10">

            {/* India Tours */}
            <li className="relative group">
              <button
                type="button"
                className="flex items-center gap-1 font-medium hover:text-blue-600"
              >
                India Tours
                <MdKeyboardArrowDown size={18} />
              </button>

              <div className="absolute left-0 top-full z-50 hidden pt-2 group-hover:block">
                <div className="min-w-[200px] rounded-md border bg-white shadow-lg py-2">
                  <a href="/tourdata" className="hover:border-b-6 border-pink-500 block px-4 py-2 hover:bg-gray-100">
                    Kerala
                  </a>
                  <a href="/tourdata" className=" hover:border-b-6 border-pink-500 block px-4 py-2 hover:bg-gray-100">
                    Himachal
                  </a>
                  <a href="/tourdata" className="hover:border-b-6 border-pink-500 block px-4 py-2 hover:bg-gray-100">
                    Kashmir
                  </a>
                  <a href="/tourdata" className="hover:border-b-6 border-pink-500 block px-4 py-2 hover:bg-gray-100">
                    Sikkim
                  </a>
                </div>
              </div>
            </li>

            {/* International Tours */}
            <li className="relative group">
              <button
                type="button"
                className="flex items-center gap-1 font-medium hover:text-blue-600"
              >
                International Tours
                <MdKeyboardArrowDown size={18} />
              </button>

              <div className="absolute left-0 top-full z-50 hidden pt-2 group-hover:block">
                <div className="min-w-[200px] rounded-md border bg-white shadow-lg py-2">
                  <Link href="/tourdata" className="hover:border-b-6 border-pink-500 block px-4 py-2 hover:bg-gray-100">
                    SLinkngapore
                  </Link>
                  <Link href="/tourdata" className="hover:border-b-6 border-pink-500 block px-4 py-2 hover:bg-gray-100">
                    Thailand
                  </Link>
                  <Link href="/tourdata" className="hover:border-b-6 border-pink-500 block px-4 py-2 hover:bg-gray-100">
                    Sri Lanka
                  </Link>
                  <Link href="/tourdata" className="hover:border-b-6 border-pink-500 block px-4 py-2 hover:bg-gray-100">
                    Dubai
                  </Link>
                </div>
              </div>
            </li>

          </ul>
        </div>
        <div className='min-[840px]:hidden text-2xl'>
          <FaBars />
        </div>
      </div>
    </nav>
  )
}

export default Navbar




export function LoginModal({ popup, isLogin, setLoggedInUser, setIsLogin }) {

  const [showPassword, setShowPassword] = useState(false);



  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    password: "",
  });



  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };


  const handleSignup = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const alreadyExists = users.find(
      (user) => user.mobile === formData.mobile
    );

    if (alreadyExists) {
      alert("User already exists");
      return;
    }

    users.push(formData);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup Successful");
    popup(false)
    setIsLogin(true);

    setFormData({
      name: "",
      mobile: "",
      password: "",
    });
  };

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
      (u) =>
        u.mobile === formData.mobile &&
        u.password === formData.password
    );


    if (!user) {
      alert("Invalid Credentials");
      return;
    }

    setLoggedInUser(user.name);
    setIsLogin(true)
    localStorage.setItem("currentUser", JSON.stringify(user));

    alert(`Welcome ${user.name}`);

    popup(false);
  };

  const handleGoogleSignup = async () => {
    try {
      const result = await signInWithPopup(auth, provider);

      const user = result.user;

      const userData = {
        name: user.displayName,
        email: user.email,
        photo: user.photoURL,
      };

      localStorage.setItem(
        "currentUser",
        JSON.stringify(userData)
      );

      setLoggedInUser(user.displayName);
      setIsLogin(true)
      alert(`Welcome ${user.displayName}`);
      popup(false);

    } catch (error) {
      console.log(error);
    }
  };


  return (
    <div className='absolute m-auto flex justify-center items-center z-20 top-5 right-0 w-full h-full '>
      <div className=" w-[560px] bg-white rounded-sm shadow-lg">
        {/* Header */}
        <div className="relative px-6 pt-6">
          <button className="absolute right-3 top-3 border border-gray-400 rounded-md p-1">
            <ImCross onClick={() => popup(false)} size={24} className="text-gray-500" />
          </button>
          {/* tourPopup */}

          <h2 className="text-center text-[28px] font-bold text-gray-800">
            Log in to your account
          </h2>

          <div className="mt-4 border-b border-gray-300" />
        </div>

        {/* Content */}
        <div className="px-14 py-12">
          <h3 className="text-[24px] font-semibold text-gray-800 mb-4">
            Welcome to Holidify
          </h3>

          {/* Mobile Input */}
          <div className='flex flex-col gap-5'>

            {
              !isLogin && (
                <div className="flex h-16 border border-gray-400 rounded overflow-hidden">
                  <div className="flex items-center  px-5 gap-4 flex-1">
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter Name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full h-16 border-none border-gray-400 rounded px-4"
                    />
                  </div>
                </div>
              )
            }
            <div className="flex h-16 border border-gray-400 rounded overflow-hidden">
              <div className="flex items-center gap-2 px-4 border-r border-gray-300 bg-white">
                <span className="text-2xl">🇮🇳</span>
                <span className="text-[18px] text-gray-700">+91</span>
              </div>

              <div className="flex items-center px-5 gap-4 flex-1">
                <IoMdPhonePortrait
                  size={20}
                  className="text-gray-500"
                />

                <input
                  type="number"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  placeholder="Enter Mobile"
                  className="w-full outline-none text-[18px]"
                />
              </div>
            </div>
            <div className="flex h-16 border border-gray-400 rounded overflow-hidden">
              <div className="flex items-center px-5 gap-4 flex-1">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter Password"
                  className="w-full outline-none text-[18px]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
                </button>
              </div>
            </div>
          </div>

          {/* OTP Button */}
          <button
            onClick={isLogin ? handleLogin : handleSignup}
            className="w-[260px] h-16 bg-gradient-to-r from-[#ff4343] to-[#ff5c93] text-white text-[18px] font-semibold rounded-2xl mx-auto block mt-6"
          >
            {isLogin ? "Log In" : "Sign Up"}
          </button>

          {/* Login With Email */}
          <div className="text-center mt-5">
            <button className="text-[#3a76b7] font-semibold text-[16px]">
              Login With Email
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center my-10">
            <div className="flex-1 border-b border-gray-400" />
            <span className="px-3 text-[20px] font-semibold text-gray-800">
              OR
            </span>
            <div className="flex-1 border-b border-gray-400" />
          </div>

          {/* Google Login */}
          {/* <button className="w-full h-17 border border-[#4a83ff] rounded-3xl flex items-center justify-center gap-4 text-[#3d7cff] font-semibold text-[18px]">
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt="Google"
              className="w-8 h-8"
            />
            Login with Google
          </button> */}

            <button
            onClick={handleGoogleSignup}
            className="w-full h-17 border border-[#4a83ff] rounded-3xl flex items-center justify-center gap-4 text-[#3d7cff] font-semibold text-[18px]"
          >
            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt="Google"
              className="w-8 h-8"
            />
            Sign Up with Google
          </button>

          <div className="text-center mt-5">
            {isLogin ? (
              <>
                <span className="text-gray-600">
                  Don't have an account?
                </span>

                <button
                  onClick={() => setIsLogin(false)}
                  className="ml-2 text-blue-600 font-semibold"
                >
                  Sign Up
                </button>
              </>
            ) : (
              <>
                <span className="text-gray-600">
                  Already have an account?
                </span>

                <button
                  onClick={() => setIsLogin(true)}
                  className="ml-2 text-blue-600 font-semibold"
                >
                  Login
                </button>
              </>
            )}
          </div>
          {/* Email Signup */}
          
        </div>
      </div>
    </div>
  );
}