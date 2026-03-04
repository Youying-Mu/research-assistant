'use client';

import { useState } from 'react';

export default function Home() {
  const [paperText, setPaperText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // 分析论文的函数（调用自己的后端API）
  const analyzePaper = async () => {
    if (!paperText.trim()) {
      alert('请输入论文内容');
      return;
    }

    setLoading(true);
    
    try {
      // 调用自己的API路由
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text: paperText })
      });

      const data = await response.json();
      console.log('API返回原始数据:', data);

      if (data.error) {
        alert('错误：' + data.error);
        console.error(data);
      } else {
        setResult(data);
      }
    } catch (error) {
      alert('网络错误：' + error.message);
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

return (
    <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      {/* 标题 */}
      <h1 style={{ fontSize: '2.5rem', textAlign: 'center', color: '#333' }}>
        📚 科研助手 - 论文智能分析
      </h1>
      
      {/* 分割线 */}
      <hr style={{ margin: '20px 0', border: '1px solid #eee' }} />
      
      {/* 两列布局 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {/* 左侧：输入区 */}
        <div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>📝 输入论文</h2>
          <textarea
            value={paperText}
            onChange={(e) => setPaperText(e.target.value)}
            placeholder="请粘贴论文摘要或全文..."
            style={{
              width: '100%',
              height: '300px',
              padding: '12px',
              border: '2px solid #ddd',
              borderRadius: '8px',
              fontSize: '16px',
              fontFamily: 'inherit'
            }}
          />
          
          {/* 分析按钮 */}
          <button
            onClick={analyzePaper}
            disabled={loading}
            style={{
              width: '100%',
              padding: '12px',
              marginTop: '10px',
              backgroundColor: loading ? '#ccc' : '#0070f3',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontSize: '16px',
              cursor: loading ? 'not-allowed' : 'pointer'
            }}
          >
            {loading ? '⏳ 分析中...' : '🔍 开始分析'}
          </button>
        </div>
        
        {/* 右侧：结果区 */}
        <div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>📊 分析结果</h2>
          <div style={{
            border: '2px solid #eee',
            borderRadius: '8px',
            padding: '20px',
            minHeight: '300px',
            backgroundColor: '#fafafa'
          }}>
            {!result ? (
              <p style={{ color: '#999', textAlign: 'center' }}>
                在左侧输入论文，点击分析按钮查看结果
              </p>
            ) : (
              <div>
                {/* 研究问题 */}
                <div style={{ marginBottom: '20px' }}>
                  <h3 style={{ color: '#0070f3', marginBottom: '10px' }}>📌 研究问题</h3>
                  <p>{result.researchQuestion || '无'}</p>
                </div>
                
                {/* 方法 */}
                <div style={{ marginBottom: '20px' }}>
                  <h3 style={{ color: '#0070f3', marginBottom: '10px' }}>⚙️ 方法</h3>
                  <p>{result.method || '无'}</p>
                </div>
                
                {/* 创新点 */}
                <div style={{ marginBottom: '20px' }}>
                  <h3 style={{ color: '#0070f3', marginBottom: '10px' }}>💡 创新点</h3>
                  <p>{result.innovation || '无'}</p>
                </div>
                
                {/* 潜在不足 */}
                <div>
                  <h3 style={{ color: '#0070f3', marginBottom: '10px' }}>⚠️ 潜在不足</h3>
                  <p>{result.limitations || '无'}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* 底部说明 */}
      <hr style={{ margin: '40px 0 20px', border: '1px solid #eee' }} />
      <p style={{ textAlign: 'center', color: '#999' }}>
        科研助手 v1.0 - 调用后端API
      </p>
    </main>
  );
}