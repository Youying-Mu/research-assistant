import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { text } = await request.json();
    
    if (!text) {
      return NextResponse.json({ error: '请输入论文内容' }, { status: 400 });
    }

    // 调用阿里百炼API
    const response = await fetch('https://dashscope.aliyuncs.com/api/v1/services/aigc/text-generation/generation', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.ALIYUN_API_KEY}`
      },
      body: JSON.stringify({
        model: process.env.ALIYUN_MODEL || 'qwen-turbo',
        input: {
          messages: [
            {
              role: 'system',
              content: '你是一个科研助手，专门分析论文。请严格按照JSON格式输出，包含researchQuestion、method、innovation、limitations四个部分。'
            },
            {
              role: 'user',
              content: `请分析这篇论文：\n${text}`
            }
          ]
        },
        parameters: {
          temperature: 0.1,
          result_format: 'message'
        }
      })
    });

    const data = await response.json();
    
    // 阿里API返回格式处理
    if (data.code) {
      return NextResponse.json({ error: data.message }, { status: 400 });
    }

    // 提取返回内容
    const resultText = data.output?.choices?.[0]?.message?.content || '';
    
    // 解析JSON
    try {
      const result = JSON.parse(resultText);
      return NextResponse.json(result);
    } catch {
      const jsonMatch = resultText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return NextResponse.json(JSON.parse(jsonMatch[0]));
      }
      return NextResponse.json({ raw: resultText });
    }

  } catch (error) {
    console.error('API调用错误:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}