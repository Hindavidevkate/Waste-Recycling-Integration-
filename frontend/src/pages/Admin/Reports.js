import React, { useState } from 'react';
import API from '../../services/api';

const Reports = () => {
    const [loading, setLoading] = useState(false);

    const generateReport = async () => {
        setLoading(true);
        try {
            const token = sessionStorage.getItem('token');
            // Fetch stats and pickups to create a comprehensive report
            const [statsRes, pickupsRes] = await Promise.all([
                API.get('/admin/stats', { headers: { Authorization: `Bearer ${token}` } }),
                API.get('/pickups/all', { headers: { Authorization: `Bearer ${token}` } })
            ]);

            const stats = statsRes.data;
            const pickups = pickupsRes.data;

            // Generate CSV Content
            let csvContent = "data:text/csv;charset=utf-8,";
            
            // Section 1: Overall Stats
            csvContent += "=== ECOCYCLE PLATFORM DAILY REPORT ===\r\n\r\n";
            csvContent += "METRIC,VALUE\r\n";
            csvContent += `Total Users,${stats.totalUsers}\r\n`;
            csvContent += `Verified Transporters,${stats.totalTransporters}\r\n`;
            csvContent += `Active Recyclers,${stats.totalRecyclers}\r\n`;
            csvContent += `Total Waste Pickups,${stats.totalPickups}\r\n`;
            csvContent += `Pending Pickups,${stats.pendingPickups}\r\n`;
            csvContent += `Active Bids,${stats.activeBids}\r\n\r\n`;

            // Section 2: Recent Pickups Data
            csvContent += "=== RECENT WASTE PICKUP DATA ===\r\n";
            csvContent += "ID,WASTE TYPE,WEIGHT (KG),STATUS,PRODUCER\r\n";
            
            pickups.forEach(p => {
                const id = p._id;
                const type = p.wasteType || 'N/A';
                const weight = p.estimatedWeight || 0;
                const status = p.status || 'N/A';
                const producer = p.userId?.name ? p.userId.name.replace(/,/g, '') : 'Unknown';
                
                csvContent += `${id},${type},${weight},${status},${producer}\r\n`;
            });

            // Create downloadable link
            const encodedUri = encodeURI(csvContent);
            const link = document.createElement("a");
            link.setAttribute("href", encodedUri);
            link.setAttribute("download", `EcoCycle_Daily_Report_${new Date().toISOString().slice(0,10)}.csv`);
            document.body.appendChild(link);
            
            link.click(); // This will download the file
            document.body.removeChild(link); // Clean up
            
        } catch (err) {
            console.error('Failed to generate report', err);
            alert('Failed to generate report. Make sure your local server is running.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h2 className="text-3xl font-bold text-gray-900">Reports Management</h2>
                <p className="text-gray-500 mt-1">Download and analyze platform data and metrics.</p>
            </div>
            
            <div className="bg-white p-12 rounded-3xl shadow-sm border border-gray-100 text-center max-w-2xl mx-auto mt-12">
                <div className="w-20 h-20 bg-eco-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-eco-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                </div>
                <h3 className="text-2xl font-bold mb-4">Platform Data Export</h3>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                    Export a consolidated CSV report containing user statistics, waste management metrics, and comprehensive pickup logs.
                </p>
                <button 
                    onClick={generateReport}
                    disabled={loading}
                    className="px-8 py-4 bg-eco-600 font-bold rounded-xl shadow-lg hover:bg-eco-700 transition-all text-white active:scale-95 disabled:opacity-50 flex items-center gap-2 justify-center w-full sm:w-auto mx-auto"
                >
                    {loading ? (
                        <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            Compiling Data...
                        </>
                    ) : (
                        'Generate Daily Report (CSV)'
                    )}
                </button>
            </div>
        </div>
    );
};

export default Reports;
