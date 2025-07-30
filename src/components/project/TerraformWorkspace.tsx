import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Resource {
  type: string;
  name: string;
  status: 'planned' | 'applied' | 'destroyed';
  properties: Record<string, any>;
}

interface TerraformWorkspaceProps {
  isOpen: boolean;
  onClose: () => void;
}

const TerraformWorkspace: React.FC<TerraformWorkspaceProps> = ({
  isOpen,
  onClose
}) => {
  const [resources, setResources] = useState<Resource[]>([
    {
      type: 'aws_instance',
      name: 'web',
      status: 'planned',
      properties: {
        ami: 'ami-0c55b159cbfafe1d0',
        instance_type: 't2.micro',
        region: 'us-west-2'
      }
    },
    {
      type: 'aws_security_group',
      name: 'web_sg',
      status: 'planned',
      properties: {
        name_prefix: 'web-sg',
        vpc_id: 'vpc-12345678'
      }
    }
  ]);

  const [activeTab, setActiveTab] = useState<'resources' | 'plan'>('resources');
  const [isPlanning, setIsPlanning] = useState(false);
  const [planOutput, setPlanOutput] = useState('');

  const handlePlan = async () => {
    setIsPlanning(true);
    setActiveTab('plan');
    
    setPlanOutput('正在执行 terraform plan...\n');
    
    setTimeout(() => {
      setPlanOutput(prev => prev + `
Terraform will perform the following actions:

  # aws_instance.web will be created
  + resource "aws_instance" "web" {
      + ami                          = "ami-0c55b159cbfafe1d0"
      + instance_type                = "t2.micro"
      + availability_zone            = (known after apply)
      + private_dns                  = (known after apply)
      + private_ip                   = (known after apply)
      + public_dns                   = (known after apply)
      + public_ip                    = (known after apply)
    }

  # aws_security_group.web_sg will be created
  + resource "aws_security_group" "web_sg" {
      + name_prefix                  = "web-sg"
      + vpc_id                       = "vpc-12345678"
    }

Plan: 2 to add, 0 to change, 0 to destroy.`);
      setIsPlanning(false);
    }, 2000);
  };

  const handleApply = () => {
    setResources(prev => prev.map(resource => ({
      ...resource,
      status: 'applied'
    })));
    alert('资源部署成功！');
  };

  const handleDestroy = () => {
    if (window.confirm('确定要销毁所有资源吗？此操作不可逆！')) {
      setResources(prev => prev.map(resource => ({
        ...resource,
        status: 'destroyed'
      })));
      alert('资源已销毁！');
    }
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-xl w-full max-w-md h-5/6 flex flex-col mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 头部 */}
        <div className="flex flex-col sm:flex-row items-center justify-between p-4 border-b gap-2">
          <div className="flex items-center space-x-4">
            <h2 className="text-lg sm:text-xl font-semibold">☁️ Terraform工作台</h2>
            <div className="flex space-x-2">
              <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">
                🟢 已连接
              </span>
              <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                📍 us-west-2
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors self-end sm:self-auto"
          >
            ✕
          </button>
        </div>

        {/* 标签页 */}
        <div className="flex border-b overflow-x-auto">
          {[
            { key: 'resources', label: '📊 资源概览', icon: '📊' },
            { key: 'plan', label: '🎯 执行计划', icon: '🎯' }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`px-4 py-2 font-medium transition-colors whitespace-nowrap ${
                activeTab === tab.key
                  ? 'border-b-2 border-blue-500 text-blue-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 内容区域 */}
        <div className="flex-1 flex overflow-hidden">
          {activeTab === 'resources' && (
            <div className="flex-1 p-4">
              {/* 资源统计 */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">
                    {resources.filter(r => r.type.includes('instance')).length}
                  </div>
                  <div className="text-sm text-gray-600">🖥️ 计算资源</div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">
                    {resources.filter(r => r.type.includes('security_group')).length}
                  </div>
                  <div className="text-sm text-gray-600">🔒 安全组</div>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-purple-600">
                    {resources.filter(r => r.status === 'applied').length}
                  </div>
                  <div className="text-sm text-gray-600">✅ 已部署</div>
                </div>
              </div>

              {/* 资源列表 */}
              <div className="space-y-3">
                <h3 className="font-semibold text-lg mb-4">🏗️ 基础设施资源</h3>
                {resources.map((resource, index) => (
                  <div key={index} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">
                          {resource.type.includes('instance') ? '🖥️' : 
                           resource.type.includes('security_group') ? '🔒' : '📦'}
                        </span>
                        <div>
                          <div className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">
                            {resource.type}.{resource.name}
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            {resource.type === 'aws_instance' ? 'EC2实例' : 
                             resource.type === 'aws_security_group' ? '安全组' : '其他资源'}
                          </div>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        resource.status === 'applied' ? 'bg-green-100 text-green-800' :
                        resource.status === 'planned' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {resource.status === 'applied' ? '✅ 已部署' :
                         resource.status === 'planned' ? '📋 计划中' : '🗑️ 已销毁'}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      {Object.entries(resource.properties).map(([key, value]) => (
                        <div key={key} className="flex justify-between p-2 bg-gray-50 rounded">
                          <span className="text-gray-600">{key}:</span>
                          <span className="font-mono text-gray-800">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'plan' && (
            <div className="flex-1 p-4">
              <div className="h-full border rounded-lg">
                <div className="p-3 bg-gray-50 border-b">
                  <span className="font-medium">📋 执行计划输出</span>
                </div>
                <div className="p-4 h-full overflow-auto">
                  <pre className="text-sm font-mono whitespace-pre-wrap bg-gray-900 text-green-400 p-4 rounded">
                    {planOutput || '点击 "Plan" 按钮开始执行计划...'}
                  </pre>
                  {isPlanning && (
                    <div className="flex items-center mt-4">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500 mr-2"></div>
                      <span className="text-sm text-gray-600">正在分析配置...</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 底部操作栏 */}
        <div className="flex flex-col sm:flex-row items-center justify-between p-4 border-t bg-gray-50 gap-2">
          <div className="flex flex-wrap gap-2 justify-center">
            <button
              onClick={handlePlan}
              disabled={isPlanning}
              className="px-3 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50 transition-colors text-sm"
            >
              📋 Plan
            </button>
            <button
              onClick={handleApply}
              className="px-3 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors text-sm"
            >
              🚀 Apply
            </button>
            <button 
              onClick={handleDestroy}
              className="px-3 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors text-sm"
            >
              🗑️ Destroy
            </button>
          </div>
          <div className="flex flex-wrap gap-2 justify-center mt-2 sm:mt-0">
            <button className="px-3 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors text-sm">
              📤 导出配置
            </button>
            <button className="px-3 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition-colors text-sm">
              📋 模板库
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default TerraformWorkspace;