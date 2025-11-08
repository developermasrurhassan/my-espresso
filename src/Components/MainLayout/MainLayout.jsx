import React from 'react';
import Header from '../Header/Header';
import { Outlet } from 'react-router';

const MainLayout = () => {
    return (
        <div>
            <header>
                <Header></Header>
            </header>

            <main className='max-w-7xl'>
                <Outlet></Outlet>
            </main>
        </div>
    );
};

export default MainLayout;