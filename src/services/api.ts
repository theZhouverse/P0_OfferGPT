const defaultApiBaseUrl = process.env.NODE_ENV === 'production' ? '/api' : 'http://localhost:5002/api';
const API_BASE_URL = (process.env.REACT_APP_API_BASE_URL?.trim() || defaultApiBaseUrl).replace(/\/+$/, '');
const REQUEST_TIMEOUT_MS = 15_000;

export class ApiError extends Error {
  constructor(readonly status: number) {
    super(`请求失败（HTTP ${status}）`);
  }
}

const apiRequest = async <T = any>(endpoint: string, options: RequestInit = {}): Promise<T> => {
  const headers = new Headers(options.headers);
  if (typeof options.body === 'string' && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const controller = new AbortController();
  const abort = () => controller.abort();
  if (options.signal?.aborted) {
    abort();
  } else {
    options.signal?.addEventListener('abort', abort, { once: true });
  }

  let timedOut = false;
  const timeout = setTimeout(() => {
    timedOut = true;
    abort();
  }, REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new ApiError(response.status);
    }

    return await response.json();
  } catch (error) {
    if (timedOut) {
      throw new Error('请求超时，请稍后重试');
    }
    throw error;
  } finally {
    clearTimeout(timeout);
    options.signal?.removeEventListener('abort', abort);
  }
};

export interface Article {
  id: string;
  title: string;
  description: string;
  tags: string[];
  readTime: string;
  category: string;
  categoryColor: string;
  isHot: boolean;
  author: string;
  publishDate: string;
  views: number;
  content?: string;
  url?: string;
}

export const articlesAPI = {
  getArticles: (signal?: AbortSignal) =>
    apiRequest<{ articles: Record<string, Article> }>('/articles', { signal }),
  getArticle: (articleId: string, signal?: AbortSignal) =>
    apiRequest<Article>(`/articles/${encodeURIComponent(articleId)}`, { signal }),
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
  getProjects: (params?: { category?: string; tab?: string }, signal?: AbortSignal) => {
    const queryParams = new URLSearchParams();
    if (params?.category) queryParams.append('category', params.category);
    if (params?.tab) queryParams.append('tab', params.tab);
    const query = queryParams.toString();
    return apiRequest(query ? `/thesis/projects?${query}` : '/thesis/projects', { signal });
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
  getPracticeProjects: (signal?: AbortSignal) => apiRequest('/practice/projects', { signal }),
  
  // 获取练习项目详情
  getPracticeDetail: (projectId: string, signal?: AbortSignal) =>
    apiRequest(`/practice/detail/${projectId}`, { signal }),
  
  // 获取项目分类列表
  getPracticeCategories: (signal?: AbortSignal) => apiRequest('/practice/categories', { signal }),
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
export default {
  articlesAPI,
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
