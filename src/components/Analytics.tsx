import React, { useState, useMemo } from 'react';
import {
  BarChart3,
  TrendingUp,
  Filter,
  Search,
  ArrowUpDown,
  Calendar,
  Layers,
  Database,
  Download,
  RefreshCw,
  PieChart,
  Info,
} from 'lucide-react';
import { sampleAnalyticsData } from '../data/portfolioData';
import { AnalyticsRecord } from '../types';

export const Analytics: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [sortField, setSortField] = useState<keyof AnalyticsRecord>('date');
  const [sortAsc, setSortAsc] = useState<boolean>(false);
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);

  // Available categories
  const categories = ['All', 'Equity Funds', 'Debt Funds', 'Hybrid Schemes', 'Index / ETF', 'Small Cap'];

  // Filtered and sorted dataset
  const processedData = useMemo(() => {
    return sampleAnalyticsData
      .filter((item) => {
        const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
        const matchesSearch =
          item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
          item.region.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        const valA = a[sortField];
        const valB = b[sortField];
        if (typeof valA === 'number' && typeof valB === 'number') {
          return sortAsc ? valA - valB : valB - valA;
        }
        return sortAsc
          ? String(valA).localeCompare(String(valB))
          : String(valB).localeCompare(String(valA));
      });
  }, [selectedCategory, searchTerm, sortField, sortAsc]);

  // Aggregate KPI computations
  const totalRecords = processedData.length;
  const totalVolume = processedData.reduce((acc, curr) => acc + curr.metricA, 0);
  const avgSip = totalRecords > 0 ? Math.round(processedData.reduce((acc, curr) => acc + curr.metricB, 0) / totalRecords) : 0;
  const growthRate = '+16.8%';

  // Category Distribution Map
  const categoryDistribution = useMemo<Record<string, number>>(() => {
    const counts: Record<string, number> = {};
    sampleAnalyticsData.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + item.metricA;
    });
    return counts;
  }, []);

  const totalAllVolume = useMemo(() => {
    return Object.values(categoryDistribution).reduce((acc: number, val: number) => acc + val, 0) || 1;
  }, [categoryDistribution]);

  const handleSort = (field: keyof AnalyticsRecord) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  // Export filtered data as CSV
  const handleExportCSV = () => {
    const headers = ['Record ID', 'Date', 'Category', 'Region', 'AUM Index', 'SIP Units', 'Status'];
    const rows = processedData.map((d) => [d.id, d.date, d.category, d.region, d.metricA, d.metricB, d.status]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `analytics_export_${selectedCategory.toLowerCase().replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSearchTerm('');
    setSortField('date');
    setSortAsc(false);
  };

  return null;
};
