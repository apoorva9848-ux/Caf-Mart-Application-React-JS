import React from 'react'
import { Route, Routes, Link } from 'react-router-dom';
import Home from './Home'
import ContactUs from './ContactUs';
import Login from './Login';
import Cart from './Cart';
import SignUp from './SignUp';
import Products from './Products';
import '../App.css'
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import UDashboard from "./UDashborad";
import { GiCoffeeCup } from 'react-icons/gi';
import { clearLoginStatus } from '../slices/userSlice';
import Regular from './Regular';
import Flavoured from './Flavoured';
import ProCoffee from './ProCoffee';
import Equipment from './Equipment';
import Viewallproducts from './Viewallproducts';
import Profileimg from './Profileimg';
import { FaShoppingCart } from 'react-icons/fa'
import { IoLogOutSharp } from 'react-icons/io5'
import { AiFillHome } from 'react-icons/ai'
import { useState } from 'react'

function Header() {
    let { isSuccess } = useSelector(state => state.user)
    //get dispathc function to call action creator functions
    let dispatch = useDispatch();

    //get navigate functon to navigate programatically
    let navigate = useNavigate();

    const userlogout = () => {
        localStorage.clear();
        dispatch(clearLoginStatus);
        navigate("/login");
    }
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };
    return (
        <div>
            <nav className="navbar navbar-expand-lg navbar-light head">
                <b><h1 className='brand ps-3'><GiCoffeeCup /> Café Mart</h1></b>
                <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav"
                    aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                {isSuccess !== true ? (
                    <div className="collapse navbar-collapse" id="navbarNav">
                        {/* <ul className={`navbar-links ${isOpen ? 'active' : ''}`}> */}
                        <ul className="navbar-nav p-2 me-2">

                            <div className='ps-4'>
                                <li className="nav-item active bg "><b>
                                    <Link className='nav-link bt-tt' to='/' style={{ color: '#d2ba96' }}>HOME</Link></b>
                                </li>
                            </div>
                            <div className='ps-4'>
                                <li className="nav-item bg "><b>
                                    <Link className='nav-link bt-tt' to='/signup' style={{ color: '#d2ba96' }}>SIGN UP</Link></b>
                                </li>
                            </div>
                            <div className='ps-4'>
                                <li className="nav-item bg"><b>
                                    <Link className='nav-link bt-tt' to='/login' style={{ color: '#d2ba96' }}>LOGIN</Link></b>
                                </li>
                            </div>
                            <div className='ps-4'>
                                <li className="nav-item bg"><b>
                                    <Link className='nav-link bt-tt' to='/contactus' style={{ color: '#d2ba96' }}>CONTACT US</Link></b>
                                </li>
                            </div>
                        </ul>
                        <div className="navbar-toggle" onClick={toggleMenu}>
                            <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'}`}></i>
                        </div>
                        {/* </div> */}
                    </div>
                ) : (
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav me-2">
                            <div className='ps-4'>
                                <li className="nav-item"><b>
                                    <Link className='nav-link d-block mx-auto' to='/userdashboard' style={{ color: '#76581b', fontSize: '35px' }}><AiFillHome /></Link></b>
                                </li>
                            </div>
                            <div className='ps-4'>
                                <li className="nav-item"><b>
                                    <Link className='nav-link' to='/cart' style={{ color: '#76581b', fontSize: '35px' }}><FaShoppingCart /></Link></b>
                                </li>
                            </div>
                            <div className='ps-4'>
                                <li className="nav-item"><b>
                                    <Link className='nav-link' onClick={userlogout} to='/login' style={{ color: '#76581b', fontSize: '35px' }}><IoLogOutSharp /></Link></b>
                                </li>
                            </div>
                        </ul>
                    </div>
                )}
            </nav >

            {/* Routing */}
            <Routes>
                <Route path='/' element={<Home />}></Route>
                <Route path='/signup' element={<SignUp />}></Route>
                <Route path='/login' element={<Login />}></Route>
                <Route path='/contactus' element={<ContactUs />}></Route>
                <Route path='/userdashboard' element={<UDashboard />}></Route>
                <Route path='/regular' element={<Regular />}></Route>
                <Route path='/flavour' element={<Flavoured />}></Route>
                <Route path='/procoffee' element={<ProCoffee />}></Route>
                <Route path='/equipment' element={<Equipment />}></Route>
                <Route path='profileimg' element={<Profileimg />}></Route>
                <Route path='/viewallproducts' element={<Viewallproducts />}></Route>
                <Route path='products' element={<Products />}></Route>
                <Route path='/cart' element={< Cart />}></Route>
            </Routes>
        </div >
    )
}

export default Header