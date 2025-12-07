import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

export async function POST(request: NextRequest) {
  try {
    const apiKey = process.env.OPENAI_API_KEY;
    
    if (!apiKey) {
      return NextResponse.json(
        { error: 'OpenAI API key is not configured. Please add OPENAI_API_KEY to your environment variables.' },
        { status: 500 }
      );
    }

    const openai = new OpenAI({ apiKey });

    const body = await request.json();
    const { subject, gradeLevel, topic, duration, objectives } = body;

    if (!subject || !gradeLevel || !topic) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const prompt = `Create a detailed lesson plan for the following:

Subject: ${subject}
Grade Level: ${gradeLevel}
Topic: ${topic}
Duration: ${duration || 'Not specified'}
Learning Objectives: ${objectives || 'Not specified'}

Please provide a comprehensive lesson plan that includes:
1. Learning Objectives
2. Materials Needed
3. Introduction/Hook (5-10 minutes)
4. Main Teaching Activities (step by step)
5. Practice Activities
6. Assessment Methods
7. Homework/Extension Activities
8. Differentiation Strategies

Format the response in a clear, structured way that teachers can easily follow.`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are an experienced educational curriculum designer who creates detailed, practical lesson plans for teachers.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    const lessonPlan = completion.choices[0]?.message?.content;

    return NextResponse.json({ lessonPlan });
  } catch (error) {
    console.error('Error generating lesson plan:', error);
    return NextResponse.json(
      { error: 'Failed to generate lesson plan. Please check your API key and try again.' },
      { status: 500 }
    );
  }
}
