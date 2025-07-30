import React, { useState } from 'react';
import { MapPinIcon, CurrencyDollarIcon, ClockIcon, BookmarkIcon } from '@heroicons/react/24/outline';
import { BookmarkIcon as BookmarkSolidIcon } from '@heroicons/react/24/solid';
import { useNavigate } from 'react-router-dom';

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  description: string;
  requirements: string[];
  posted: string;
  saved: boolean;
}

const JobList: React.FC = () => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState<Job[]>([
    {
      id: '1',
      title: '前端开发工程师',
      company: '腾讯科技',
      location: '深圳',
      salary: '15-25K',
      type: '全职',
      description: '负责公司核心产品的前端开发工作，参与产品需求分析和技术方案设计。',
      requirements: ['React', 'TypeScript', 'Node.js', '3年以上经验'],
      posted: '2天前',
      saved: false
    },
    {
      id: '2',
      title: 'React开发工程师',
      company: '字节跳动',
      location: '北京',
      salary: '20-35K',
      type: '全职',
      description: '参与抖音、今日头条等产品的前端开发，负责用户界面优化和性能提升。',
      requirements: ['React', 'Vue.js', 'JavaScript', '5年以上经验'],
      posted: '1天前',
      saved: true
    },
    {
      id: '3',
      title: '全栈开发工程师',
      company: '阿里巴巴',
      location: '杭州',
      salary: '18-30K',
      type: '全职',
      description: '负责电商平台的全栈开发，包括前端界面和后端API设计。',
      requirements: ['React', 'Node.js', 'MongoDB', 'AWS'],
      posted: '3天前',
      saved: false
    }
  ]);

  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const toggleSaveJob = (jobId: string) => {
    setJobs(jobs.map(job => 
      job.id === jobId ? { ...job, saved: !job.saved } : job
    ));
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || 
                         (filter === 'saved' && job.saved) ||
                         (filter === 'recent' && job.posted.includes('天前'));
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* 搜索和筛选 */}
      <div className="bg-white p-4 shadow-sm sticky top-16 z-30">
        <div className="mb-4">
          <input
            type="text"
            placeholder="搜索职位或公司"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        <div className="flex space-x-2">
          {[
            { key: 'all', label: '全部' },
            { key: 'recent', label: '最新' },
            { key: 'saved', label: '已收藏' }
          ].map(item => (
            <button
              key={item.key}
              onClick={() => setFilter(item.key)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === item.key
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* 职位列表 */}
      <div className="p-4 space-y-4">
        {filteredJobs.map(job => (
          <div key={job.id} className="bg-white rounded-lg p-4 shadow-sm border border-gray-200">
            <div className="flex justify-between items-start mb-3">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{job.title}</h3>
                <p className="text-blue-600 font-medium">{job.company}</p>
              </div>
              <button
                onClick={() => toggleSaveJob(job.id)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                {job.saved ? (
                  <BookmarkSolidIcon className="h-5 w-5 text-blue-500" />
                ) : (
                  <BookmarkIcon className="h-5 w-5 text-gray-400" />
                )}
              </button>
            </div>

            <div className="flex items-center space-x-4 mb-3 text-sm text-gray-600">
              <div className="flex items-center">
                <MapPinIcon className="h-4 w-4 mr-1" />
                {job.location}
              </div>
              <div className="flex items-center">
                <CurrencyDollarIcon className="h-4 w-4 mr-1" />
                {job.salary}
              </div>
              <div className="flex items-center">
                <ClockIcon className="h-4 w-4 mr-1" />
                {job.type}
              </div>
            </div>

            <p className="text-gray-700 mb-3 text-sm">{job.description}</p>

            <div className="flex flex-wrap gap-2 mb-3">
              {job.requirements.map((req, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-full"
                >
                  {req}
                </span>
              ))}
            </div>

            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-500">{job.posted}</span>
              <div className="flex space-x-2">
                <button 
                  onClick={() => navigate('/job/interview')}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
                >
                  查看详情
                </button>
                <button className="px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors">
                  立即申请
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredJobs.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">暂无符合条件的职位</p>
        </div>
      )}
    </div>
  );
};

export default JobList;