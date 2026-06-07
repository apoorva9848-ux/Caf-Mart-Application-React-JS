import React from 'react'
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import img1 from '../images/scimg1.jpg'
import img2 from '../images//scimg2.jpg'
import img3 from '../images/scimg4.jpg'
import catimg1 from '../images/catimg1.jpg'
import catimg2 from '../images/catimg2.jpg'
import catimg3 from '../images/catimg3.jpg'
import catimg4 from '../images/catimg4.jpg'
function Home() {
    const settings = {
        dots: true,
        infinite: true,
        speed: 2,
        // slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true
    };
    return (
        <div className="container-fluid pt-5">
            <Slider {...settings} className='carousel '>
                <div className='carousel'>
                    <img src={img1} alt="coffeeImg" className="scroll-img" />
                </div>
                <div className='carousel'>
                    <img src={img2} alt="coffeeImg" className="scroll-img" />
                </div>
                <div className='carousel'>
                    <img src={img3} alt="coffeeImg" className="scroll-img" />
                </div>
            </Slider>
            <div className='row p-5'><h1 className='caption d-block mx-auto text-center'>Coffee crafted with love, just for you.</h1></div>
            <div className='row row-cols-lg-4 row-cols-md-2 p-2 '>
                <div className='col'>
                    <img src={catimg1} alt="Regular" className="rounded-circle w-75 d-block mx-auto p-2" /><br /><h4 className="text-center">Regular Coffee</h4>
                </div>
                <div className='col'>
                    <img src={catimg2} alt="Flavour" className="rounded-circle w-75 d-block mx-auto p-2" /><br /><h4 className="text-center">Flavoured Coffee</h4>
                </div>

                <div className='col'>
                    <img src={catimg3} alt="Products" className="rounded-circle w-75 d-block mx-auto p-2" /><br /><h4 className="text-center">Coffee Products</h4>
                </div>
                <div className='col'>
                    <img src={catimg4} alt="Equipment" className=" rounded-circle w-75 d-block mx-auto p-2" /><br /><h4 className="text-center">Coffee Equipment</h4>
                </div>

            </div>
        </div>

    )
};


export default Home;