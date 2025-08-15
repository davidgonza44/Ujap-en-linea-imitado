import express from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';

const app = express();

const onProxyError = (err, req, res) => {
  console.error('Proxy error:', err.message);
  if (!res.headersSent) {
    res.status(502).json({ error: 'Bad gateway' });
  }
};

app.use('/auth', createProxyMiddleware({ target: 'http://auth-service:4001', changeOrigin: true, onError: onProxyError }));
app.use('/payment', createProxyMiddleware({ target: 'http://payment-service:4002', changeOrigin: true, onError: onProxyError }));
app.use('/schedule', createProxyMiddleware({ target: 'http://schedule-service:4003', changeOrigin: true, onError: onProxyError }));

app.listen(4000, () => console.log('API Gateway running on port 4000'));
