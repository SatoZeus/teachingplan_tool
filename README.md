# Teaching Plan Tool

A modern, minimal and efficient web application that helps teachers automatically generate lesson plans and practice exercises with the help of AI.

## Features

- 📚 **AI-Powered Lesson Plans**: Generate comprehensive lesson plans based on subject, grade level, and topic
- ✍️ **Practice Exercise Generator**: Create custom practice exercises and quizzes
- 🎨 **Modern UI**: Clean, minimal interface built with Next.js and Tailwind CSS
- ⚡ **Fast & Efficient**: Server-side rendering for optimal performance

## Getting Started

### Prerequisites

- Node.js 18+ installed
- OpenAI API key (for AI generation features)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/SatoZeus/teachingplan_tool.git
cd teachingplan_tool
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory and add your OpenAI API key:
```
OPENAI_API_KEY=your_api_key_here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Generating Lesson Plans
1. Navigate to the Lesson Plan Generator
2. Enter the subject, grade level, and topic
3. Specify duration and learning objectives
4. Click "Generate Lesson Plan"

### Creating Practice Exercises
1. Navigate to the Exercise Generator
2. Select the subject and difficulty level
3. Specify the number of questions
4. Click "Generate Exercises"

## Tech Stack

- **Framework**: Next.js 16
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **AI Integration**: OpenAI API

## License

MIT
