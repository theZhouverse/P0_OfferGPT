import unittest

from app import app


class CatalogApiTests(unittest.TestCase):
    def setUp(self):
        self.client = app.test_client()

    def test_project_detail_resolves_catalog_and_filename_ids(self):
        catalog = self.client.get('/api/projects').get_json()
        filename_id = 'hr-specia;ist-1'
        project = catalog[filename_id]
        self.assertEqual(project['id'], 'hr-specialist-1')

        for endpoint in ('/api/projects', '/api/practice/detail'):
            for project_id in (project['id'], filename_id):
                with self.subTest(endpoint=endpoint, project_id=project_id):
                    response = self.client.get(f'{endpoint}/{project_id}')
                    self.assertEqual(response.status_code, 200)
                    self.assertEqual(response.get_json(), project)

    def test_article_category_endpoints_agree_with_catalog(self):
        response = self.client.get('/api/articles')
        self.assertEqual(response.status_code, 200)
        catalog = response.get_json()

        response = self.client.get('/api/articles/categories')
        self.assertEqual(response.status_code, 200)
        categories = response.get_json()
        self.assertEqual(categories, catalog['categories'])

        for slug, label, example_id in (
            ('hr_insights', 'HR真话', 'hr_insights_1'),
            ('resume_tips', '简历避雷', 'resume_tips_1'),
            ('ai_impact', 'AI变局', 'ai_job_risk_2024'),
        ):
            with self.subTest(category=slug):
                response = self.client.get('/api/articles', query_string={'category': slug})
                self.assertEqual(response.status_code, 200)
                filtered = response.get_json()
                expected = {
                    article_id: article
                    for article_id, article in catalog['articles'].items()
                    if article['category'] == label
                }
                self.assertIn(example_id, expected)
                self.assertEqual(filtered['articles'], expected)
                self.assertEqual(filtered['category_info'], categories[slug])
                self.assertCountEqual(categories[slug]['articles'], expected)

    def test_unknown_article_category_returns_not_found(self):
        response = self.client.get('/api/articles', query_string={'category': 'unknown'})
        self.assertEqual(response.status_code, 404)

    def test_article_detail_preserves_chinese_as_utf8(self):
        response = self.client.get('/api/articles/hr_insights_1')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.mimetype, 'application/json')
        self.assertEqual(response.get_json()['category'], 'HR真话')
        self.assertIn('HR真话'.encode('utf-8'), response.data)
