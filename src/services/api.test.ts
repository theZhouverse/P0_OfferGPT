import { projectAPI, writingAPI } from './api';

const originalFetch = global.fetch;
const fetchMock = jest.fn();

beforeEach(() => {
  fetchMock.mockReset().mockResolvedValue({
    ok: true,
    json: async () => [],
  });
  global.fetch = fetchMock;
});

afterEach(() => {
  global.fetch = originalFetch;
  jest.useRealTimers();
});

test('catalog GET requests do not require a JSON content type', async () => {
  await projectAPI.getProjects();

  const [, request] = fetchMock.mock.calls[0];
  expect(new Headers(request.headers).has('Content-Type')).toBe(false);
});

test('JSON POST requests send the content type and data', async () => {
  const data = { style: 'news', prompt: '写一段新闻' };
  await writingAPI.generateContent(data);

  const [, request] = fetchMock.mock.calls[0];
  expect(new Headers(request.headers).get('Content-Type')).toBe('application/json');
  expect(request.method).toBe('POST');
  expect(JSON.parse(request.body)).toEqual(data);
});

test('a configured API base overrides the local URL and accepts a trailing slash', async () => {
  const originalBase = process.env.REACT_APP_API_BASE_URL;
  process.env.REACT_APP_API_BASE_URL = 'https://api.example.test/api/';

  try {
    jest.isolateModules(() => {
      const { projectAPI: configuredProjects } = require('./api') as typeof import('./api');
      void configuredProjects.getProjects();
    });

    expect(fetchMock.mock.calls[0][0]).toBe('https://api.example.test/api/projects');
  } finally {
    if (originalBase === undefined) {
      delete process.env.REACT_APP_API_BASE_URL;
    } else {
      process.env.REACT_APP_API_BASE_URL = originalBase;
    }
  }
});

test('an unfinished request is cancelled after 15 seconds', async () => {
  jest.useFakeTimers();
  let requestSignal: AbortSignal | undefined;
  fetchMock.mockImplementation((_url: string, request: RequestInit) =>
    new Promise((_resolve, reject) => {
      requestSignal = request.signal ?? undefined;
      requestSignal?.addEventListener('abort', () => reject(new Error('Aborted')), { once: true });
    })
  );

  const pending = projectAPI.getProjects();
  expect(requestSignal?.aborted).toBe(false);
  jest.advanceTimersByTime(15000);

  await expect(pending).rejects.toThrow('请求超时');
  expect(requestSignal?.aborted).toBe(true);
});
