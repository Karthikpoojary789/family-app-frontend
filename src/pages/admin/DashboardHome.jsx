import React, { useEffect, useState } from 'react';
import { fetchAnalyticsOverview, fetchAnalyticsCharts } from '../../services/api';
import { Bar, Line } from 'react-chartjs-2';
import Loader from '../../components/Loader';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

function DashboardHome() {
    const [stats, setStats] = useState(null);
    const [chartData, setChartData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadData() {
            try {
                const [s, c] = await Promise.all([fetchAnalyticsOverview(), fetchAnalyticsCharts()]);
                setStats(s.data);
                setChartData(c.data);
            } catch (error) {
                console.error('Failed to load dashboard data:', error);
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, []);

    if (loading) return <Loader />;

    const monthlyTrends = chartData?.monthlyData || [];
    const monthlyFormattedData = {
        labels: monthlyTrends.map(t => `${t._id.month}/${t._id.year}`) || [],
        datasets: [
            {
                label: 'Marriage Registrations',
                data: monthlyTrends.map(t => t.count) || [],
                borderColor: 'rgb(79, 70, 229)',
                backgroundColor: 'rgba(79, 70, 229, 0.5)',
                tension: 0.4,
            },
        ],
    };

    const districtStats = chartData?.districtData || [];
    const districtFormattedData = {
        labels: districtStats.map(d => d._id || 'Unknown') || [],
        datasets: [
            {
                label: 'Notices per District',
                data: districtStats.map(d => d.count) || [],
                backgroundColor: 'rgba(129, 140, 248, 0.8)',
                borderRadius: 8,
            },
        ],
    };

    return (
        <div className="space-y-12 animate-fade-in">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Total Notices', value: stats?.totalNotices, color: 'indigo', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
                    { label: 'Pending Approvals', value: stats?.pendingNotices || 0, color: 'amber', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
                    { label: 'Total Objections', value: stats?.totalObjections, color: 'rose', icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z' },
                    { label: 'Fraud Alerts', value: stats?.highRiskFraudCases, color: 'slate', icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' },
                ].map((item, i) => (
                    <div key={i} className="card-premium !p-6 flex items-center gap-4 sm:gap-6 group hover:border-indigo-200 transition-all">
                        <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-${item.color}-100 text-${item.color}-600 flex items-center justify-center group-hover:bg-${item.color}-600 group-hover:text-white transition-all duration-500 shrink-0`}>
                            <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} />
                            </svg>
                        </div>
                        <div className="min-w-0">
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 truncate">{item.label}</p>
                            <p className="text-xl sm:text-2xl font-black text-slate-900">{item.value || 0}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts Section */}
            <div className="grid lg:grid-cols-2 gap-8">
                <div className="card-premium !p-8">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-lg font-bold text-slate-900">Registration Trends</h2>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Last 6 Months</span>
                    </div>
                    <div className="h-80">
                        <Line data={monthlyFormattedData} options={{ maintainAspectRatio: false }} />
                    </div>
                </div>

                <div className="card-premium !p-8">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-lg font-bold text-slate-900">District Distribution</h2>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Top Regions</span>
                    </div>
                    <div className="h-80">
                        <Bar data={districtFormattedData} options={{ maintainAspectRatio: false }} />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DashboardHome;
