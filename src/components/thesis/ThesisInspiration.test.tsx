import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { thesisAPI } from '../../services/api';
import ThesisInspiration from './ThesisInspiration';

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

test('loads one catalog for project cards, category counts, and category changes', async () => {
  const getProjects = jest.spyOn(thesisAPI, 'getProjects').mockResolvedValue({
    web: { id: 'web', title: '网页设计', category: 'Web 开发', icon: '💻' },
    data: { id: 'data', title: '数据可视化', category: '数据分析', icon: '📊' },
  });
  const container = document.createElement('div');
  const root = createRoot(container);

  try {
    await act(async () => {
      root.render(
        <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <ThesisInspiration />
        </MemoryRouter>
      );
    });

    expect(getProjects).toHaveBeenCalledTimes(1);
    expect(container.textContent).toContain('📚全部2+');
    expect(container.textContent).toContain('📊数据分析1+');
    expect(container.textContent).toContain('网页设计');
    expect(container.textContent).toContain('数据可视化');

    const dataCategory = Array.from(container.querySelectorAll('button'))
      .find(element => element.textContent === '📊数据分析1+');
    expect(dataCategory).toBeDefined();
    await act(async () => {
      dataCategory!.click();
    });

    expect(container.textContent).toContain('数据可视化');
    expect(container.textContent).not.toContain('网页设计');
    expect(getProjects).toHaveBeenCalledTimes(1);
  } finally {
    act(() => root.unmount());
    getProjects.mockRestore();
  }
});
