(function() {
  const host = window.location.hostname;
  let apiBase;

  // PRODUCTION: Vercel → InfinityFree
  if (host.includes('vercel.app')) {
      apiBase = 'https://amdox-jobportal.infinityfreeapp.com/backend';
  }
  // LOCALHOST
  else if (host === 'localhost' || host === '127.0.0.1') {
      const pathParts = window.location.pathname.split('/').filter(p => p);
      const projectFolder = pathParts[0];
      apiBase = window.location.protocol + '//' + host + '/' + projectFolder + '/backend';
  }
  // DEFAULT
  else {
      apiBase = '/backend';
  }

  window.API_BASE = apiBase;
  console.log('🔧 API Base:', apiBase);
})();