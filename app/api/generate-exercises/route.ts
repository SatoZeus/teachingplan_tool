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
    const { subject, gradeLevel, topic, numberOfQuestions, questionType } = body;

    if (!subject || !gradeLevel || !topic || !numberOfQuestions) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const prompt = `Create ${numberOfQuestions} practice ${questionType || 'mixed'} questions for:

Subject: ${subject}
Grade Level: ${gradeLevel}
Topic: ${topic}
Question Type: ${questionType || 'Mixed (multiple choice, short answer, etc.)'}

Requirements:
1. Create exactly ${numberOfQuestions} questions
2. Include clear, age-appropriate language for ${gradeLevel} students
3. Provide answer keys at the end
4. Make questions progressive in difficulty
5. Include a mix of recall, understanding, and application questions
6. Format clearly with numbered questions

Please structure the output as:
- Questions section with all questions numbered
- Answer Key section with correct answers`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are an experienced teacher who creates engaging and educational practice exercises for students.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    const exercises = completion.choices[0]?.message?.content;

    return NextResponse.json({ exercises });
  } catch (error) {
    console.error('Error generating exercises:', error);
    return NextResponse.json(
      { error: 'Failed to generate exercises. Please check your API key and try again.' },
      { status: 500 }
    );
  }
}
