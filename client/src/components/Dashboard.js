import React, { useState, useEffect } from 'react';
import axios from 'axios';
import StatsCard from './StatsCard';
import RevenueChart from './RevenueChart';
import './Dashboard.css';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [revenueByVenue, setRevenueByVenue] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('Dashboard');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsResponse, revenueResponse] = await Promise.all([
        axios.get('/api/dashboard/stats'),
        axios.get('/api/dashboard/revenue-venues')
      ]);
      setStats(statsResponse.data);
      setRevenueByVenue(revenueResponse.data);
      setError(null);
    } catch (err) {
      setError('Failed to load dashboard data');
      console.error('Error fetching dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  const tabs = ['General', 'Booking', 'Coaching', 'Dashboard'];

  const getFilteredStats = () => {
    if (!stats) return null;
    
    switch (activeTab) {
      case 'General':
        return {
          activeMembers: stats.activeMembers,
          inactiveMembers: stats.inactiveMembers,
          trialConversionRate: stats.trialConversionRate,
          totalRevenue: stats.totalRevenue,
          refundsAndDisputes: stats.refundsAndDisputes
        };
      case 'Booking':
        return {
          bookingsCount: stats.bookingsCount,
          bookingRevenue: stats.bookingRevenue,
          venueUtilization: stats.venueUtilization,
          couponRedemption: stats.couponRedemption,
          repeatBookingRate: stats.repeatBookingRate
        };
      case 'Coaching':
        return {
          coachingRevenue: stats.coachingRevenue
        };
      case 'Dashboard':
      default:
        return stats;
    }
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading">
          <div style={{ marginBottom: '20px' }}>Loading dashboard...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-container">
        <div className="error">
          <div style={{ fontSize: '3rem', marginBottom: '20px' }}>⚠️</div>
          {error}
        </div>
      </div>
    );
  }

  const filteredStats = getFilteredStats();

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Venue Booking Dashboard</h1>
      </header>

      <div className="dashboard-content">
        <div className="tabs-container">
          {tabs.map(tab => (
            <button
              key={tab}
              className={`tab-button ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <section className="stats-section">
          <div className="stats-grid">
            {activeTab === 'General' && (
              <>
                <StatsCard
                  title="Active Members"
                  value={filteredStats?.activeMembers || 0}
                  color="#4CAF50"
                />
                <StatsCard
                  title="Inactive Members"
                  value={filteredStats?.inactiveMembers || 0}
                  color="#F44336"
                />
                <StatsCard
                  title="Trial Conversion Rate"
                  value={`${filteredStats?.trialConversionRate || '0.00'}%`}
                  color="#2196F3"
                />
                <StatsCard
                  title="Total Revenue"
                  value={`₹${filteredStats?.totalRevenue || '0.00'}`}
                  color="#009688"
                  highlight
                />
                <StatsCard
                  title="Refunds & Disputes"
                  value={filteredStats?.refundsAndDisputes || 0}
                  color="#FF5722"
                />
              </>
            )}

            {activeTab === 'Booking' && (
              <>
                <StatsCard
                  title="Bookings"
                  value={filteredStats?.bookingsCount || 0}
                  color="#9C27B0"
                />
                <StatsCard
                  title="Booking Revenue"
                  value={`₹${filteredStats?.bookingRevenue || '0.00'}`}
                  color="#00BCD4"
                />
                <StatsCard
                  title="Venue Utilization"
                  value={`${filteredStats?.venueUtilization || '0.00'}%`}
                  color="#795548"
                />
                <StatsCard
                  title="Coupon Redemption"
                  value={filteredStats?.couponRedemption || 0}
                  color="#E91E63"
                />
                <StatsCard
                  title="Repeat Booking Rate"
                  value={`${filteredStats?.repeatBookingRate || '0.00'}%`}
                  color="#3F51B5"
                />
              </>
            )}

            {activeTab === 'Coaching' && (
              <>
                <StatsCard
                  title="Coaching Revenue"
                  value={`₹${filteredStats?.coachingRevenue || '0.00'}`}
                  color="#FF9800"
                />
              </>
            )}

            {activeTab === 'Dashboard' && (
              <>
                <StatsCard
                  title="Active Members"
                  value={filteredStats?.activeMembers || 0}
                  color="#4CAF50"
                />
                <StatsCard
                  title="Inactive Members"
                  value={filteredStats?.inactiveMembers || 0}
                  color="#F44336"
                />
                <StatsCard
                  title="Trial Conversion Rate"
                  value={`${filteredStats?.trialConversionRate || '0.00'}%`}
                  color="#2196F3"
                />
                <StatsCard
                  title="Coaching Revenue"
                  value={`₹${filteredStats?.coachingRevenue || '0.00'}`}
                  color="#FF9800"
                />
                <StatsCard
                  title="Bookings"
                  value={filteredStats?.bookingsCount || 0}
                  color="#9C27B0"
                />
                <StatsCard
                  title="Booking Revenue"
                  value={`₹${filteredStats?.bookingRevenue || '0.00'}`}
                  color="#00BCD4"
                />
                <StatsCard
                  title="Venue Utilization"
                  value={`${filteredStats?.venueUtilization || '0.00'}%`}
                  color="#795548"
                />
                <StatsCard
                  title="Coupon Redemption"
                  value={filteredStats?.couponRedemption || 0}
                  color="#E91E63"
                />
                <StatsCard
                  title="Repeat Booking Rate"
                  value={`${filteredStats?.repeatBookingRate || '0.00'}%`}
                  color="#3F51B5"
                />
                <StatsCard
                  title="Total Revenue"
                  value={`₹${filteredStats?.totalRevenue || '0.00'}`}
                  color="#009688"
                  highlight
                />
                <StatsCard
                  title="Refunds & Disputes"
                  value={filteredStats?.refundsAndDisputes || 0}
                  color="#FF5722"
                />
              </>
            )}
          </div>
        </section>

        {(activeTab === 'Dashboard' || activeTab === 'General') && (
          <section className="revenue-section">
            <h2>Plot of Revenue vs Venue</h2>
            <RevenueChart data={revenueByVenue} />
          </section>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

