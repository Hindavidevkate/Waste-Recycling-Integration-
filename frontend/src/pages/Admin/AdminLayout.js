import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../../components/Admin/Sidebar';
import TopBar from '../../components/Admin/TopBar';

const AdminLayout = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <Sidebar />

            <div className="flex-1 flex flex-col ml-64">
                {/* Header */}
                <TopBar />

                {/* Main Content */}
                <main className="p-8 animate-fade-in flex-grow">
                    <div className="max-w-7xl mx-auto">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
