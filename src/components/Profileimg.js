import React from 'react'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import { IoLogIn } from 'react-icons/io5'
import { useNavigate } from 'react-router'
import { useState } from 'react'
function Profileimg() {
    let [img, setImg] = useState(null);
    const { register, handleSubmit, formState: { errors } } = useForm()
    const nav = useNavigate();
    const onFormSubmit = (userObj) => { }
    //on image select
    const onImageSelect = (event) => {

        setImg(event.target.files[0]);
        // setFile(event.target.files[0])
        //console.log(event.target.files[0]);
        //  console.log(event);
    };
    return (
        <div>
            <div className='row p-3'>
                <h2><center>UPLOAD PROFILE IMAGE</center></h2>
            </div>
            <form className='p-5 signup mx-auto' onSubmit={handleSubmit(onFormSubmit)}>
                <div className="form-group p-2 w-75 mx-auto">
                    <label >Select image</label>
                    <input type="file" className="form-control" {...register("photo", { required: true })}
                        onChange={(event) => onImageSelect(event)} placeholder="Upload Image" />
                    {errors.username?.type === 'required' && <p className='text-danger lead'>*image required*</p>}
                </div>
                <div className='text-center pt-4'>
                    <button type="submit" className="btn pt-2 pb-1 ps-3 pe-3  w-50 submit" style={{ background: "#76581b", color: '#EDB765' }}>Signup <IoLogIn /></button>
                </div>
            </form>
        </div>
    )
}

export default Profileimg