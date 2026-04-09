import React from 'react';
import Headers from '../Header/Header';
import { Outlet } from 'react-router-dom';
import Footer from '../Footer/Footer';
import SideBar from '../SideBar/SideBar';
import "./Root.css";


const Root = () => {
    return (
        <div>
            <Headers />
            <div className='side-out'>
                <SideBar />
                <Outlet />
            </div>
            <Footer />

            
        </div>
    );
};

export default Root;