import React, { act } from 'react';
import { createRoot, Root } from 'react-dom/client';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { practiceEnvironmentAPI } from '../../services/api';
import DynamicPracticeRoutes from './DynamicPracticeRoutes';

jest.mock('../../services/api', () => ({
  practiceEnvironmentAPI: {
    getPracticeProjects: jest.fn(),
    getPracticeCategories: jest.fn(),
    getPracticeDetail: jest.fn(),
  },
}));

const practiceAPI = jest.mocked(practiceEnvironmentAPI);
let container: HTMLDivElement;
let root: Root;

beforeAll(() => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
});

afterAll(() => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: undefined });
});

beforeEach(() => {
  jest.resetAllMocks();
  practiceAPI.getPracticeProjects.mockResolvedValue([]);
  practiceAPI.getPracticeCategories.mockResolvedValue({ categories: [] });
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

async function renderPractice(path: string) {
  await act(async () => {
    root.render(
      <MemoryRouter initialEntries={[path]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Routes>
          <Route path="/practice/*" element={<DynamicPracticeRoutes />} />
        </Routes>
      </MemoryRouter>
    );
  });
}

test('requests the practice catalog once when opening the index', async () => {
  await renderPractice('/practice');

  expect(container.textContent).toContain('实践空间 - 智能化学习体验');
  expect(practiceAPI.getPracticeProjects).toHaveBeenCalledTimes(1);
  expect(practiceAPI.getPracticeCategories).toHaveBeenCalledTimes(1);
});

test('starts a direct detail request without waiting for the practice catalog', async () => {
  practiceAPI.getPracticeProjects.mockReturnValue(new Promise(() => {}));
  practiceAPI.getPracticeDetail.mockReturnValue(new Promise(() => {}));

  await renderPractice('/practice/detail/web-project');

  expect(container.textContent).toContain('正在加载项目详情');
  expect(practiceAPI.getPracticeDetail).toHaveBeenCalledTimes(1);
  expect(practiceAPI.getPracticeProjects).not.toHaveBeenCalled();
});

test('shows available project IDs for a malformed detail path', async () => {
  practiceAPI.getPracticeProjects.mockResolvedValue([{ id: 'available-project' }]);

  await renderPractice('/practice/detail/extra/segment');

  expect(container.textContent).toContain('项目不存在');
  expect(container.textContent).toContain('available-project');
  expect(practiceAPI.getPracticeProjects).toHaveBeenCalledTimes(1);
  expect(practiceAPI.getPracticeDetail).not.toHaveBeenCalled();
});

test('shows the missing-project message if suggestions fail', async () => {
  practiceAPI.getPracticeProjects.mockRejectedValue(new Error('Service unavailable'));

  await renderPractice('/practice/detail');

  expect(container.textContent).toContain('项目不存在');
  expect(container.textContent).toContain('无法加载项目列表');
});
