import React from 'react'
import Nav from "./nav";

const Contact = () => {
    return (
        <>
            <Nav />
            <div className="page contact">
                <h2>Contact Me</h2>
                <p><b><i class="fa-solid fa-envelope"></i> Email :</b>  rahulvearma17@gmail.com</p>
                <p><b><i class="fa-solid fa-phone"></i> Mobile :</b> +91-6006295290</p>
                <div className='mediaPosition'>
                    <a href='https://github.com/Rahulverma143' target='blank' className='btn' style={{ marginRight: "30px" }}>Github  <i class="fa-brands fa-github"></i></a>
                    <a href='https://www.linkedin.com/in/rahulverma505/' target='blank' className='btn'>Linkedin <i class="fa-brands fa-linkedin"></i></a>

                </div>
            </div>
        </>
    );
};

export default Contact;