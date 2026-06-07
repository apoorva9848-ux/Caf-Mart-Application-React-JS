import React from 'react'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import { IoLogIn } from 'react-icons/io5'
import '../App.css'
import { useNavigate } from 'react-router'
import { Form } from 'react-bootstrap'
function SignUp() {
    const { register, handleSubmit, formState: { errors } } = useForm()
    const nav = useNavigate();
    const onFormSubmit = (userObj) => {
        //make post request
        axios.post('http://localhost:4005/userapi/create', userObj)
            .then(res => {
                console.log(res);
                alert(res.data.message)
                if (res.data.message === 'New User created')
                    nav("/login")
            })
            .catch(err => {
                console.log(err);
                alert('Error Occurred')
            })
    }
    return (
        <div className='d-flex mx-auto'>
            <form className='p-5 signup mx-auto' onSubmit={handleSubmit(onFormSubmit)}>
                <h2 className='text-center pt-3 display-5 text-dark'><b>SIGNUP</b></h2>
                <hr />
                <div className="form-group p-2 w-75 mx-auto">
                    <label >Username</label>
                    <input type="text" className="form-control" {...register("username", { required: true })} placeholder="Enter Username" />
                    {errors.username?.type === 'required' && <p className='text-danger lead'>*username required*</p>}
                </div>
                <div className="form-group p-2 w-75 mx-auto">
                    <label >Email ID</label>
                    <input type="email" className="form-control" placeholder="Enter email id" {...register("email")}></input>
                </div>
                <div className="form-group p-2 w-75 mx-auto">
                    <label >Password</label>
                    <input type="password" className="form-control" placeholder="Enter Password" {...register("password", { required: true })} />
                    {errors.password?.type === 'required' && <p className='text-danger lead'>*password required*</p>}
                </div>
                <div className="form-group p-2 w-75 mx-auto">
                    <label >Re-enter Password</label>
                    <input type="password" className="form-control" placeholder="Re-Enter Password" {...register("repassword", { required: true })} />
                    {errors.password?.type === 'required' && <p className='text-danger lead'>*password required*</p>}
                </div>
                <div className="form-group p-2 w-75 mx-auto">
                    <label >Phone Number</label>
                    <input type="text" className="form-control" {...register("phonenumber", { minLength: 10, maxLength: 10 })} placeholder="Enter Phone Number" />
                    {errors.phonenumber?.type === 'minLength' && <p className='text-danger lead'>*must contain 10 digits</p>}
                    {errors.phonenumber?.type === 'maxLength' && <p className='text-danger lead'>*must not exceed 10 digits</p>}
                </div>
                {/* <div className="form-group p-2 w-75 mx-auto">
                    <Form.Group className="mb-3 d-block mx-auto">
                        <Form.Label>Select type of User</Form.Label> <br />
                        user type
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
                <div className='text-center pt-4'>
                    <button type="submit" className="btn pt-2 pb-1 ps-3 pe-3  w-50 submit" style={{ background: "#76581b", color: '#EDB765' }}>Signup <IoLogIn /></button>
                </div>
            </form>
        </div>
    )
}

export default SignUp