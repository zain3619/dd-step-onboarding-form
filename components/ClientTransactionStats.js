'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  CheckCircle, 
  Clock, 
  XCircle, 
  DollarSign, 
  BarChart3,
  Calendar,
  Activity,
  HandHeart,
  Users,
  Building2
} from 'lucide-react';
import {t} from "@/lib/translations";

const ClientTransactionStats = () => {

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTransactionStats();
  }, []);

  const fetchTransactionStats = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/client-transaction-stats');
      const data = await response.json();
      
      if (data.success) {
        setStats(data);
      } else {
        setError(data.message || 'Failed to fetch transaction stats');
      }
    } catch (err) {
      setError('Error fetching transaction statistics');
      console.error('Error fetching stats:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-PH', {
      style: 'currency',
      currency: 'PHP'
    }).format(amount);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Approved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  if (loading) {
    return (
      <section className="py-16 my-8 bg-gradient-to-br from-gray-50 to-gray-100 mx-4 md:mx-8 rounded-2xl shadow-lg dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded mb-4 mx-auto w-64"></div>
            <p className="text-gray-600 dark:text-gray-300 text-center mb-8">{t('loadingStatistics')}</p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white dark:bg-gray-700 rounded-xl p-6 md:p-8 shadow-md">
                  <div className="h-16 w-16 bg-gray-200 dark:bg-gray-600 rounded-full mx-auto mb-6"></div>
                  <div className="h-8 bg-gray-200 dark:bg-gray-600 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-16 my-8 bg-gradient-to-br from-red-50 to-red-100 mx-4 md:mx-8 rounded-2xl shadow-lg dark:from-red-900/20 dark:to-red-800/20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 text-center">
          <div className="text-red-800 dark:text-red-200">
            <XCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-4">{t('failedToLoadStatistics')}</h3>
            <p className="text-lg">{error}</p>
            <button 
              onClick={fetchTransactionStats}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Retry
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (!stats) return null;

  const statCards = [
    {
      number: stats.data?.total_transactions || 5508,
      label: t('assistanceRequests'),
      icon: HandHeart
    },
    {
      number: stats.data?.total_services || 18,
      label: t('availableServices'),
      icon: Users
    },
    {
      number: stats.data?.total_departments || 8,
      label: t('serviceDepartments'),
      icon: Building2
    },
    {
      number: '24/7',
      label: t('alwaysOpen'),
      icon: Clock
    }
  ];

  return (
    <div className="space-y-6">
      {/* Main Stats Section with Home Page Design */}
      <section className="py-16 my-8 bg-gradient-to-br from-gray-50 to-gray-100 mx-4 md:mx-8 rounded-2xl shadow-lg dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              {t('communityAssistanceImpact')}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              {t('helpingNeedyPeople')}
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {statCards.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="group relative bg-white dark:bg-gray-700 rounded-xl p-6 md:p-8 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-200 dark:border-gray-600">
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#3056D3] to-[#4F46E5] rounded-full shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div className="text-center pt-6">
                    <div className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-[#3056D3] dark:group-hover:text-[#4F46E5] transition-colors duration-300">
                      {stat.number}
                    </div>
                    <div className="text-sm md:text-base font-medium text-gray-600 dark:text-gray-300 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors duration-300">
                      {stat.label}
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-br from-[#3056D3]/5 to-[#4F46E5]/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      
    </div>
  );
};

export default ClientTransactionStats;