import React, { useState } from 'react';
import TemplateSelection, { UserInfo } from './TemplateSelection';
import ResumeEditor from './ResumeEditor';
import { User } from '../../types';

interface ResumeWorkshopProps {
  user: User | null;
  onAnalysisComplete: (score: number) => void;
  onUnlockFeatures: () => void;
}

const ResumeWorkshop: React.FC<ResumeWorkshopProps> = ({ user, onAnalysisComplete, onUnlockFeatures }) => {
  const [currentView, setCurrentView] = useState<'template' | 'editor'>('template');
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);

  const handleTemplateSelect = (templateId: string, userInfo: UserInfo) => {
    setSelectedTemplate(templateId);
    setUserInfo(userInfo);
    setCurrentView('editor');
  };

  const handleBackToTemplateSelection = () => {
    setCurrentView('template');
  };

  return (
    <div className="min-h-screen bg-gray-50 overflow-hidden">
      <div className="flex transition-transform duration-500 ease-in-out" 
           style={{ transform: currentView === 'template' ? 'translateX(0)' : 'translateX(-100%)' }}>
        
        {/* 模板选择页面 */}
        <div className="w-full flex-shrink-0">
          <TemplateSelection 
            user={user} 
            onTemplateSelect={handleTemplateSelect} 
            onBack={() => {}} // 在导航模式下不需要返回按钮
            hideBackButton={true}
          />
        </div>

        {/* 简历编辑页面 */}
        <div className="w-full flex-shrink-0">
          <div className="min-h-screen bg-gray-50">
            {/* 简历编辑器 */}
            {currentView === 'editor' && (
              <ResumeEditor 
                user={user} 
                onAnalysisComplete={onAnalysisComplete} 
                selectedTemplate={selectedTemplate}
                onUnlockFeatures={onUnlockFeatures}
                userInfo={userInfo}
                onBack={handleBackToTemplateSelection}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeWorkshop;