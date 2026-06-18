const request = require('supertest');
const app = require('../src/index'); // アプリケーションのエントリーポイントをインポート

describe('GET /', () => {
    it('should return 200 and render the homepage', async () => {
        const response = await request(app).get('/');
        expect(response.status).toBe(200);
        expect(response.text).toContain('Welcome to the Home Page'); // EJSテンプレートに含まれるテキストを確認
    });
});