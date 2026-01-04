// /app/page.tsx
'use client';

import { useState } from 'react';
import { AuditData } from '@/types';
import { ConclusionService } from '@/lib/services/conclusion.service';

export default function Home() {
  const [auditData, setAuditData] = useState<AuditData>({
    clientName: '',
    periodEnd: new Date().toISOString().split('T')[0],
    endingBalance: null,
    exceptionFound: 'no',
    exceptionDetail: '',
    riskLevel: 'moderate',
    allowanceForDoubtful: null,
  });

  const [conclusion, setConclusion] = useState<string>('Your generated conclusion will appear here...');

  const handleInputChange = (field: keyof AuditData, value: any) => {
    setAuditData(prev => ({ ...prev, [field]: value }));
    if (field === 'exceptionFound' && value === 'no') {
      setAuditData(prev => ({ ...prev, exceptionDetail: '' }));
    }
  };

  // 这是核心：修正后的生成函数，拼写必须完全正确
  const handleGenerate = () => {
    const generated = ConclusionService.generate(auditData);
    setConclusion(generated);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(conclusion);
      alert('Conclusion copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4 md:p-8">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-gray-800">📋 Audit Conclusion Generator</h1>
        <p className="text-gray-600 mt-2">Generate professional AR audit conclusions in seconds.</p>
      </header>
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl shadow-lg p-6 space-y-6">
          <h2 className="text-2xl font-semibold text-gray-800">1. Input Details</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Client Name *</label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., ABC Corporation Inc."
                value={auditData.clientName}
                onChange={(e) => handleInputChange('clientName', e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Period End *</label>
                <input
                  type="date"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  value={auditData.periodEnd}
                  onChange={(e) => handleInputChange('periodEnd', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Ending Balance ($) *</label>
                <input
                  type="number"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  placeholder="e.g., 1000000"
                  value={auditData.endingBalance || ''}
                  onChange={(e) => handleInputChange('endingBalance', e.target.value ? Number(e.target.value) : null)}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Risk Assessment *</label>
              <div className="flex space-x-4">
                {(['low', 'moderate', 'high'] as const).map((level) => (
                  <button
                    key={level}
                    className={`px-4 py-2 rounded-lg border ${auditData.riskLevel === level
                        ? 'bg-blue-100 border-blue-500 text-blue-700'
                        : 'bg-gray-100 border-gray-300 text-gray-700 hover:bg-gray-200'
                      }`}
                    onClick={() => handleInputChange('riskLevel', level)}
                  >
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">Exception Identified? *</label>
              <div className="flex space-x-4">
                <button
                  className={`px-4 py-2 rounded-lg border ${auditData.exceptionFound === 'no'
                      ? 'bg-green-100 border-green-500 text-green-700'
                      : 'bg-gray-100 border-gray-300 text-gray-700 hover:bg-gray-200'
                    }`}
                  onClick={() => handleInputChange('exceptionFound', 'no')}
                >
                  No
                </button>
                <button
                  className={`px-4 py-2 rounded-lg border ${auditData.exceptionFound === 'yes'
                      ? 'bg-red-100 border-red-500 text-red-700'
                      : 'bg-gray-100 border-gray-300 text-gray-700 hover:bg-gray-200'
                    }`}
                  onClick={() => handleInputChange('exceptionFound', 'yes')}
                >
                  Yes
                </button>
              </div>
            </div>
            {auditData.exceptionFound === 'yes' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Exception Details *</label>
                <textarea
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  rows={3}
                  placeholder="Describe the exception identified during testing..."
                  value={auditData.exceptionDetail}
                  onChange={(e) => handleInputChange('exceptionDetail', e.target.value)}
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Allowance for Doubtful Accounts ($)</label>
              <input
                type="number"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                placeholder="Optional"
                value={auditData.allowanceForDoubtful || ''}
                onChange={(e) => handleInputChange('allowanceForDoubtful', e.target.value ? Number(e.target.value) : null)}
              />
            </div>
          </div>
          <button
            onClick={handleGenerate} // 这里必须调用正确的函数名
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200"
          >
            🚀 Generate Audit Conclusion
          </button>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">2. Conclusion & Actions</h2>
          <div className="flex-1 mb-6">
            <div className="h-full border border-gray-200 rounded-lg p-4 overflow-y-auto bg-slate-50">
              <pre className="whitespace-pre-wrap font-sans text-gray-800">{conclusion}</pre>
            </div>
          </div>
          <div className="space-y-3">
            <button
              onClick={handleCopy}
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200"
            >
              📋 Copy to Clipboard
            </button>
            <div className="text-center text-sm text-gray-500">
              <p>Next Steps: Export to Word/Excel (Coming Soon) | Save to History (Coming Soon)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}