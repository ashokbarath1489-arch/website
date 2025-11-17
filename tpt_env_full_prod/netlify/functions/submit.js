const fetch = require('node-fetch');

exports.handler = async function(event) {
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method Not Allowed' };
  try {
    const payload = JSON.parse(event.body);
    if (!payload.type || !payload.timestamp) payload.timestamp = new Date().toISOString();
    const owner = process.env.GITHUB_OWNER;
    const repo = process.env.GITHUB_REPO;
    const path = 'data/submissions.json';
    const githubToken = process.env.GITHUB_TOKEN;
    if (!owner || !repo || !githubToken) return { statusCode: 500, body: 'Server misconfigured' };

    // Get current file
    const getUrl = `https://api.github.com/repos/${owner}/${repo}/contents/${path}`;
    const getRes = await fetch(getUrl, { headers: { Authorization: `token ${githubToken}`, 'User-Agent': 'tpt-portal' } });
    let sha = null;
    let current = [];
    if (getRes.status === 200) {
      const j = await getRes.json();
      sha = j.sha;
      const content = Buffer.from(j.content, 'base64').toString();
      current = JSON.parse(content);
    }

    current.push(payload);
    const newContent = Buffer.from(JSON.stringify(current, null, 2)).toString('base64');

    // PUT updated file
    const putRes = await fetch(getUrl, {
      method: 'PUT',
      headers: { Authorization: `token ${githubToken}`, 'Content-Type': 'application/json', 'User-Agent': 'tpt-portal' },
      body: JSON.stringify({ message: `Add submission ${payload.type} @ ${payload.timestamp}`, content: newContent, sha }),
    });

    if (!putRes.ok) {
      const err = await putRes.text();
      return { statusCode: 500, body: `GitHub update failed: ${err}` };
    }

    return { statusCode: 200, body: JSON.stringify({ ok: true }) };
  } catch (e) {
    return { statusCode: 500, body: e.message };
  }
};
