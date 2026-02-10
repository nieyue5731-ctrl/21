(function() {
    'use strict';
    const LOADING_TIMEOUT = 30000;
    const LOADING_CHECK_INTERVAL = 1000;
    let loadingStartTime = Date.now();
    let lastProgress = 0;
    let stuckCount = 0;

    const checkLoading = () => {
        const loadingEl = document.getElementById('loading');
        if (!loadingEl || loadingEl.style.display === 'none') return;
        const progressEl = document.getElementById('load-progress');
        const currentProgress = progressEl ? parseInt(progressEl.style.width || '0') : 0;
        if (currentProgress === lastProgress) { stuckCount++; }
        else { stuckCount = 0; lastProgress = currentProgress; }
        const elapsed = Date.now() - loadingStartTime;
        if (elapsed > LOADING_TIMEOUT || stuckCount > 10) {
            console.error('[Loading] Timeout or stuck detected');
            const statusEl = document.getElementById('load-status');
            if (statusEl) statusEl.textContent = '加载遇到问题，请刷新页面重试';
            const retryBtn = document.createElement('button');
            retryBtn.textContent = '重试';
            retryBtn.style.cssText = 'margin-top: 20px; padding: 10px 20px; font-size: 16px; cursor: pointer;';
            retryBtn.onclick = () => window.location.reload();
            const content = document.querySelector('.loading-content');
            if (content && !document.getElementById('loading-retry-btn')) {
                retryBtn.id = 'loading-retry-btn';
                content.appendChild(retryBtn);
            }
        } else {
            setTimeout(checkLoading, LOADING_CHECK_INTERVAL);
        }
    };
    setTimeout(checkLoading, LOADING_CHECK_INTERVAL);
})();
