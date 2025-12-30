import React from 'react';
import { BookOpen, TrendingUp, BarChart, Video } from 'lucide-react';
import Button from '../components/UI/Button';

const Education = () => {
  return (
    <div className="bg-white">
      <div className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-serif font-bold text-brand-900 mb-4">Trading Academy</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Enhance your market knowledge with our structured educational resources, ranging from fundamental concepts to advanced strategy development.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
            <img src="https://images.unsplash.com/photo-1611974765270-ca1258634369?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" className="w-full h-48 object-cover" alt="Beginner Course" />
            <div className="p-6">
              <span className="text-xs font-bold text-brand-gold uppercase tracking-wider mb-2 block">Foundation Level</span>
              <h3 className="text-xl font-bold text-brand-900 mb-2">Forex Market Fundamentals</h3>
              <p className="text-gray-600 mb-4 text-sm">A comprehensive introduction to currency trading, market terminology, and the mechanics of the forex market.</p>
              <Button variant="outline" size="sm" fullWidth>Begin Module</Button>
            </div>
          </div>
          <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
            <img src="https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" className="w-full h-48 object-cover" alt="Technical Analysis" />
            <div className="p-6">
              <span className="text-xs font-bold text-brand-gold uppercase tracking-wider mb-2 block">Intermediate Level</span>
              <h3 className="text-xl font-bold text-brand-900 mb-2">Technical Analysis & Charting</h3>
              <p className="text-gray-600 mb-4 text-sm">Master the art of reading price action, identifying trends, and utilizing indicators for entry/exit signals.</p>
              <Button variant="outline" size="sm" fullWidth>Begin Module</Button>
            </div>
          </div>
          <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
            <img src="https://images.unsplash.com/photo-1559526324-4b87b5e36e44?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" className="w-full h-48 object-cover" alt="Risk Management" />
            <div className="p-6">
              <span className="text-xs font-bold text-brand-gold uppercase tracking-wider mb-2 block">Advanced Level</span>
              <h3 className="text-xl font-bold text-brand-900 mb-2">Risk Management & Psychology</h3>
              <p className="text-gray-600 mb-4 text-sm">Learn professional capital preservation techniques, position sizing, and how to maintain trading discipline.</p>
              <Button variant="outline" size="sm" fullWidth>Begin Module</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Education;