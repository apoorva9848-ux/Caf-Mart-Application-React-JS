import React from 'react'
import { useEffect } from "react";
import { useForm } from 'react-hook-form'
import { GoSignIn } from 'react-icons/go'
import loginImg from '../images/LoginImg.svg'
import '../App.css'
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { userLogin } from '../slices/userSlice';
// import { Form } from 'react-bootstrap';

function Login() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    //get user state from redux
    let { userObj, isError, isLoading, isSuccess, errMsg } = useSelector(state => state.user)
    console.log(userObj)
    console.log(isLoading)
    //get dispathc function to call action creator functions
    let dispatch = useDispatch();

    //get navigate functon to navigate programatically
    let navigate = useNavigate();

    //when login form is submitted
    const onFormSubmit = (userCredentialsObject) => {
        // console.log(userCredentialsObject)
        // if (userCredentialsObject.userType === "user") {
        dispatch(userLogin(userCredentialsObject));
        // }
    };

    //this to be executed when either isSuccess or isError changed
    useEffect(() => {
        if (isSuccess == true) {
            navigate("/userdashboard");
        }
        // if (isSuccess === true) {
        //     navigate("/");
        // }
        if (errMsg) {
            alert(errMsg)
        }
    }, [isSuccess, isError]);
    return (
        <div className='d-flex mx-auto'>
            <form className='pt-5 ps-5 pe-5 signup mx-auto' onSubmit={handleSubmit(onFormSubmit)}>
                <h2 className='text-center pt-3 display-5 text-dark'><b>LOGIN</b></h2>
                <hr />
                <img src={loginImg} className='loginimg d-block mx-auto pb-4 pt-2' />
                <div className="form-group p-2 w-75 mx-auto">
                    <label >Username</label>
                    <input type="text" className="form-control" {...register("username", { required: true })} placeholder="Enter Username" />
                    {errors.username?.type === 'required' && <p className='text-danger lead'>*username required*</p>}
                </div>
                <div className="form-group p-2 w-75 mx-auto">
                    <label >Password</label>
                    <input type="password" className="form-control" placeholder="Enter Password" {...register("password", { required: true })} />
                    {errors.password?.type === 'required' && <p className='text-danger lead'>*password required*</p>}
                </div>
                {/* <div className="form-group p-2 w-75 mx-auto">
                    <Form.Group className="mb-3 d-block mx-auto">
                        <Form.Label>Select type of User</Form.Label> <br />
                        <Form.Check inline type="radio" id="user" style={{ fontSize: '20px' }}>
                            <Form.Check.Input
                                type="radio"
                                value="user"
                                {...register("userType", { required: true })}
                            />
                            <Form.Check.Label style={{ fontSize: '18px' }}>User</Form.Check.Label>
                        </Form.Check>
                        <Form.Check inline type="radio" id="admin" style={{ fontSize: '20px' }}>
                            <Form.Check.Input
                                type="radio"
                                value="admin"
                                {...register("userType", { required: true })}
                            />
                            <Form.Check.Label style={{ fontSize: '18px' }}>Admin</Form.Check.Label>
                        </Form.Check>
                    </Form.Group>
                </div> */}
                <div className='text-center pt-2'>
                    <button type="submit" className="btn pt-1 ps-3 pe-3 pb-3 w-50 submit bg" style={{ background: "#76581b", color: '#EDB765' }}>Login <GoSignIn /></button>
                </div>
            </form>
        </div>
    )
}

export default Login