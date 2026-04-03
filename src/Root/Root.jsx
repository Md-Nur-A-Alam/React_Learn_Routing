import React from 'react';
import NavBar from '../components/NavBar/NavBar';
import { Outlet } from 'react-router';
import SideBar from '../components/SideBar/SideBar';

const Root = () => {
    return (
        <div>
            <SideBar></SideBar>
        </div>
    );
};

export default Root;