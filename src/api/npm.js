const fetch = require('node-fetch');

const BUNDLEPHOBIA_API = 'https://bundlephobia.com/api';
const NPM_REGISTRY = 'https://registry.npmjs.org';
const NPM_DOWNLOADS_API = 'https://api.npmjs.org/downloads/point';

// Bundlephobia API
async function getPackageSize(name, version = 'latest') {
  const url = `${BUNDLEPHOBIA_API}/size?package=${encodeURIComponent(name)}@${version}`;
  const res = await fetch(url);
  
  if (!res.ok) {
    throw new Error(`获取包大小失败: ${res.status}`);
  }
  
  return res.json();
}

async function getPackageStats(name, version = 'latest') {
  const url = `${BUNDLEPHOBIA_API}/size?package=${encodeURIComponent(name)}@${version}`;
  const res = await fetch(url);
  
  if (!res.ok) {
    throw new Error(`获取包统计失败: ${res.status}`);
  }
  
  return res.json();
}

// npm Registry API
async function getPackageInfo(name) {
  const url = `${NPM_REGISTRY}/${encodeURIComponent(name)}`;
  const res = await fetch(url);
  
  if (!res.ok) {
    throw new Error(`获取包信息失败: ${res.status}`);
  }
  
  return res.json();
}

async function getDownloads(name, period = 'last-month') {
  const url = `${NPM_DOWNLOADS_API}/${period}/${encodeURIComponent(name)}`;
  const res = await fetch(url);
  
  if (!res.ok) {
    throw new Error(`获取下载量失败: ${res.status}`);
  }
  
  return res.json();
}

module.exports = {
  getPackageSize,
  getPackageStats,
  getPackageInfo,
  getDownloads
};
