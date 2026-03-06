import React, { useEffect, useState } from 'react';
import { Bar, Line, Pie } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
);

const AnalyticsDashboard = () => {
    const [data, setData] = useState(null);

    useEffect(() => {
        // Fetch data from API
        const fetchAnalytics = async () => {
            const response = await fetch('/api/admin/analytics/charts');
            const result = await response.json();
            if (result.success) setData(result.data);
        };
        fetchAnalytics();
    }, []);

    if (!data) return <div className="p-8 text-center">Loading Analytics...</div>;

    return (
        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8 bg-slate-900 min-h-screen text-white">
            <h1 className="col-span-full text-3xl font-bold mb-4">Civic Governance Analytics</h1>

            {/* Marriages per District */}
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <h2 className="text-xl mb-4">Marriages per District</h2>
                <Bar
                    data={{
                        labels: data.districtData.map(d => d._id),
                        datasets: [{
                            label: 'Notices',
                            data: data.districtData.map(d => d.count),
                            backgroundColor: 'rgba(54, 162, 235, 0.6)',
                        }]
                    }}
                />
            </div>

            {/* Marriages per Month */}
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <h2 className="text-xl mb-4">Marriages per Month</h2>
                <Line
                    data={{
                        labels: data.monthlyData.map(m => `${m._id.month}/${m._id.year}`),
                        datasets: [{
                            label: 'Monthly Growth',
                            data: data.monthlyData.map(m => m.count),
                            borderColor: 'rgb(75, 192, 192)',
                            tension: 0.1
                        }]
                    }}
                />
            </div>

            {/* Age Distribution */}
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <h2 className="text-xl mb-4">Age Distribution (Participants)</h2>
                <Pie
                    data={{
                        labels: ['18-25', '26-35', '36-50', '50+'],
                        datasets: [{
                            data: data.ageData.map(a => a.count),
                            backgroundColor: [
                                'rgba(255, 99, 132, 0.6)',
                                'rgba(75, 192, 192, 0.6)',
                                'rgba(255, 206, 86, 0.6)',
                                'rgba(153, 102, 255, 0.6)',
                            ],
                        }]
                    }}
                />
            </div>

            {/* Key Metrics Summary */}
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex flex-col justify-center">
                <h2 className="text-xl mb-4">Critical Metrics</h2>
                <div className="space-y-4">
                    <div className="flex justify-between items-center p-3 bg-slate-700 rounded-lg">
                        <span>Objection Rate</span>
                        <span className="text-blue-400 font-bold">4.2%</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-slate-700 rounded-lg">
                        <span>Fraud Detection Rate</span>
                        <span className="text-red-400 font-bold">1.8%</span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-slate-700 rounded-lg">
                        <span>Identity Trust Score</span>
                        <span className="text-green-400 font-bold">98.2%</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AnalyticsDashboard;
