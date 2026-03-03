'use client';

import { useState } from 'react';

export default function Home() {
  // 定义状态（像小盒子，用来存数据）
  const [paperText, setPaperText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // 分析论文的函数
  const analyzePaper = async () => {
    if (!paperText.trim()) {
      alert('请输入论文内容');
      return;
    }

    setLoading(true);
    
    // 模拟AI分析（先用假数据测试界面）
    setTimeout(() => {
      setResult({
        researchQuestion: {
          core: "如何用AI自动分析论文结构？",
          problem: "研究人员阅读论文耗时，需要自动化工具"
        },
        method: {
          model: "GPT-3.5-turbo",
          design: "输入论文文本，通过prompt工程提取关键信息",
          metrics: "人工评估准确率"
        },
        innovation: {
          theory: "提出了论文结构化的新方法",
          tech: "结合提示词工程和JSON输出",
          application: "可应用于学术研究辅助"
        },
        limitations: {
          method: "依赖API的准确性",
          experiment: "未在长篇论文测试",
          improvement: "需要增加更多论文类型的测试"
        }
      });
      setLoading(false);
    }, 2000); // 2秒后返回结果，模拟网络延迟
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
                  <p><strong>核心问题：</strong>{result.researchQuestion.core}</p>
                  <p><strong>解决痛点：</strong>{result.researchQuestion.problem}</p>
                </div>
                
                {/* 方法 */}
                <div style={{ marginBottom: '20px' }}>
                  <h3 style={{ color: '#0070f3', marginBottom: '10px' }}>⚙️ 方法</h3>
                  <p><strong>模型：</strong>{result.method.model}</p>
                  <p><strong>设计：</strong>{result.method.design}</p>
                  <p><strong>指标：</strong>{result.method.metrics}</p>
                </div>
                
                {/* 创新点 */}
                <div style={{ marginBottom: '20px' }}>
                  <h3 style={{ color: '#0070f3', marginBottom: '10px' }}>💡 创新点</h3>
                  <p><strong>理论：</strong>{result.innovation.theory}</p>
                  <p><strong>技术：</strong>{result.innovation.tech}</p>
                  <p><strong>应用：</strong>{result.innovation.application}</p>
                </div>
                
                {/* 潜在不足 */}
                <div>
                  <h3 style={{ color: '#0070f3', marginBottom: '10px' }}>⚠️ 潜在不足</h3>
                  <p><strong>方法局限：</strong>{result.limitations.method}</p>
                  <p><strong>实验局限：</strong>{result.limitations.experiment}</p>
                  <p><strong>改进空间：</strong>{result.limitations.improvement}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* 底部说明 */}
      <hr style={{ margin: '40px 0 20px', border: '1px solid #eee' }} />
      <p style={{ textAlign: 'center', color: '#999' }}>
        科研助手 v1.0 - 智能分析论文结构，提取核心信息
      </p>
    </main>
  );
}