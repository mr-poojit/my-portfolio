const { handler } = require('../netlify/functions/chat');

module.exports = async (req, res) => {
  const result = await handler({
    httpMethod: req.method,
    body: typeof req.body === 'string' ? req.body : JSON.stringify(req.body || {}),
    headers: req.headers || {}
  });

  res.status(result.statusCode || 200);
  if (result.headers) {
    Object.entries(result.headers).forEach(([k, v]) => res.setHeader(k, v));
  }
  res.send(result.body);
};
