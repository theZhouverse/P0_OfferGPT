// API服务文件
const API_BASE_URL = 'http://localhost:5000/api';

// 通用API请求函数
const apiRequest = async (endpoint: string, options: RequestInit = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const config: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    console.log('发起API请求:', url);
    const response = await fetch(url, config);
    console.log('API响应状态:', response.status, response.statusText);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('API响应错误:', response.status, errorText);
      throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
    }
    
    const data = await response.json();
    console.log('API响应数据:', data);
    return data;
  } catch (error) {
    console.error('API请求失败:', url, error);
    throw error;
  }
};

// 用户相关API
export const userAPI = {
  // 获取所有用户
  getUsers: () => apiRequest('/users'),
  
  // 获取指定用户信息
  getUser: (userId: string) => apiRequest(`/users/${userId}`),
};

// 项目相关API
export const projectAPI = {
  // 获取项目列表
  getProjects: (category?: string) => {
    const params = category ? `?category=${category}` : '';
    return apiRequest(`/projects${params}`);
  },
  
  // 获取项目推荐
  getRecommendations: (direction?: string) => {
    const params = direction ? `?direction=${direction}` : '';
    return apiRequest(`/projects/recommendations${params}`);
  },
  
  // 获取项目详情
  getProject: (projectId: string) => apiRequest(`/projects/${projectId}`),
};

// 职业测评API
export const careerTestAPI = {
  // 获取测评题目
  getQuestions: () => apiRequest('/career-test/questions'),
  
  // 获取测评分类
  getCategories: () => apiRequest('/career-test/categories'),
};

// 简历相关API
export const resumeAPI = {
  // 获取简历模板
  getTemplates: () => apiRequest('/resume/templates'),
  
  // 获取优化建议
  getOptimization: () => apiRequest('/resume/optimization'),
  
  // 分析简历
  analyzeResume: (resumeData: any) => apiRequest('/resume/analysis', {
    method: 'POST',
    body: JSON.stringify(resumeData),
  }),
  
  // 获取版本信息
  getVersions: () => apiRequest('/resume/versions'),
  
  // 获取优化版本列表
  getOptimizationVersions: () => apiRequest('/resume/optimization-versions'),
  
  // 获取简历优化建议
  getOptimizationSuggestions: () => apiRequest('/resume/optimization-suggestions'),
  
  // 生成简历内容
  generateContent: (userInfo: any) => apiRequest('/resume/generate-content', {
    method: 'POST',
    body: JSON.stringify({ userInfo }),
  }),
};

// 毕业设计项目API
export const thesisAPI = {
  // 获取毕业设计项目
  getProjects: (params?: { category?: string; tab?: string }) => {
    const queryParams = new URLSearchParams();
    if (params?.category) queryParams.append('category', params.category);
    if (params?.tab) queryParams.append('tab', params.tab);
    return apiRequest(`/thesis/projects?${queryParams.toString()}`);
  },
  
  // 获取单个项目详情
  getProject: (projectId: string) => apiRequest(`/thesis/projects/${projectId}`),
  
  // 获取推荐项目
  getRecommendations: (category?: string) => {
    const queryParams = category ? `?category=${category}` : '';
    return apiRequest(`/thesis/recommendations${queryParams}`);
  },
};



// 练习环境相关API
export const practiceEnvironmentAPI = {
  // 获取所有可用的练习项目列表
  getPracticeProjects: () => apiRequest('/practice/projects'),
  
  // 获取练习项目详情
  getPracticeDetail: (projectId: string) => apiRequest(`/practice/detail/${projectId}`),
  
  // 获取项目分类列表
  getPracticeCategories: () => apiRequest('/practice/categories'),
};

// 个人中心API
export const personalCenterAPI = {
  // 获取任务进度
  getTasks: () => apiRequest('/personal-center/tasks'),
  
  // 获取用户统计数据
  getStats: () => apiRequest('/personal-center/stats'),
  
  // 获取排行榜
  getRanking: () => apiRequest('/personal-center/ranking'),
};

// 面试准备API
export const interviewAPI = {
  // 获取面试题目
  getQuestions: () => apiRequest('/interview/questions'),
  
  // 获取模拟面试
  getMockSessions: () => apiRequest('/interview/mock-sessions'),
  
  // 获取面试分类
  getCategories: () => apiRequest('/interview/categories'),
};

// AI写作实验室API
export const writingAPI = {
  // 获取写作风格
  getStyles: () => apiRequest('/writing/styles'),
  
  // 生成内容
  generateContent: (data: { style: string; prompt: string }) => apiRequest('/writing/generate', {
    method: 'POST',
    body: JSON.stringify(data),
  }),
};

// 导出所有API
const api = {
  userAPI,
  projectAPI,
  careerTestAPI,
  resumeAPI,
  thesisAPI,
  practiceEnvironmentAPI,
  personalCenterAPI,
  interviewAPI,
  writingAPI,
};

export default api;