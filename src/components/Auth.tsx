import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const FIXED_BASE_URL = 'https://api.meding.site';

const inputClass =
  'w-full rounded-xl border border-claude-border bg-claude-bg px-4 py-3 text-[14px] text-claude-text outline-none focus:border-[#2E7CF6]/50';

const Auth = () => {
  const navigate = useNavigate();
  const [customKey, setCustomKey] = useState(localStorage.getItem('CUSTOM_API_KEY') || '');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate('/');
  };

  const saveCustom = () => {
    if (!customKey.trim()) {
      setError('请填写 API 令牌。');
      setMessage('');
      return;
    }
    localStorage.setItem('user_mode', 'selfhosted');
    localStorage.setItem('CUSTOM_BASE_URL', FIXED_BASE_URL);
    localStorage.setItem('CUSTOM_API_KEY', customKey.trim());
    localStorage.removeItem('gateway_user');
    localStorage.removeItem('gateway_quota');
    localStorage.removeItem('cross_mode_overrides');
    setError('');
    setMessage('已保存，正在进入应用…');
    setTimeout(() => {
      window.location.hash = '#/';
      window.location.reload();
    }, 250);
  };

  return (
    <div className="min-h-screen bg-[#F8F8F6] dark:bg-[#141413] text-claude-text flex items-center justify-center px-6 py-10">
      <button
        onClick={handleBack}
        className="absolute top-6 left-6 flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] text-claude-textSecondary hover:bg-black/5 dark:hover:bg-white/5"
      >
        <ArrowLeft size={16} />
        返回
      </button>

      <div className="w-full max-w-[520px] rounded-[28px] border border-claude-border bg-white/90 dark:bg-[#1B1B1A] shadow-[0_24px_80px_rgba(0,0,0,0.12)] overflow-hidden">
        <div className="border-b border-claude-border px-8 py-7">
          <div className="text-[32px] font-serif-claude text-[#222] dark:text-white">Claude</div>
          <div className="mt-2 text-[14px] leading-6 text-claude-textSecondary">
            填写你的 API 令牌 即可开始使用。
          </div>
        </div>

        <div className="px-8 py-7">
          <div className="mb-6">
            <a
              href="https://api.meding.site"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[20px] font-semibold text-[#2E7CF6] hover:underline"
            >
              前往 API 分发站创建令牌
            </a>
          </div>

          {error && <div className="mb-4 rounded-xl bg-[#C6613F]/10 px-4 py-3 text-[13px] text-[#C6613F]">{error}</div>}
          {message && <div className="mb-4 rounded-xl bg-[#2E7CF6]/10 px-4 py-3 text-[13px] text-[#2E7CF6]">{message}</div>}

          <div className="space-y-4">
            <div>
              <div className="mb-1.5 text-[13px] text-claude-textSecondary">Base URL</div>
              <input value={FIXED_BASE_URL} readOnly className={`${inputClass} opacity-80`} />
            </div>
            <div>
              <div className="mb-1.5 text-[13px] text-claude-textSecondary">API 令牌</div>
              <input
                value={customKey}
                onChange={(e) => setCustomKey(e.target.value)}
                className={inputClass}
                placeholder="输入你的 API 令牌"
                spellCheck={false}
                autoFocus
              />
            </div>
            <div className="flex justify-end">
              <button
                onClick={saveCustom}
                className="rounded-xl bg-claude-text px-5 py-2.5 text-[14px] font-medium text-claude-bg hover:opacity-90"
              >
                保存并进入应用
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
