import { useMemo, useRef, useState } from 'react';
import { Bot, BriefcaseBusiness, Loader2, Send, Sparkles, UserRound } from 'lucide-react';
import api from '../services/api.js';
import PageHeader from '../components/PageHeader.jsx';

const openingMessages = [
  {
    id: 'welcome',
    role: 'assistant',
    content:
      'Hi, I am CareerAI Chat. Ask me about resume fixes, job matching, interview prep, business news, or your next career move.'
  }
];

function buildLocalReply(question) {
  const text = question.toLowerCase();

  if (text.includes('resume') || text.includes('ats')) {
    return [
      'Here is a strong resume improvement path:',
      '1. Start each bullet with an action verb and include a measurable result.',
      '2. Mirror important keywords from the job description, especially tools, skills, and role titles.',
      '3. Keep the summary to 2-3 lines focused on your target role.',
      '4. Add project impact, such as speed, accuracy, revenue, users, or automation saved.',
      '5. Remove generic claims unless they are supported by evidence.'
    ].join('\n');
  }

  if (text.includes('interview') || text.includes('tell me about yourself')) {
    return [
      'Use a simple interview structure:',
      '1. Present: your current role, degree, or focus area.',
      '2. Proof: one project or achievement that shows relevant skill.',
      '3. Direction: why this role fits your next step.',
            '',
            'Keep the answer specific to your actual background and target role.'
    ].join('\n');
  }

  if (text.includes('skill') || text.includes('learn')) {
    return [
      'A focused learning plan would be:',
      '1. Core skill: JavaScript, React, state management, forms, and API handling.',
      '2. Product skill: responsive UI, accessibility, empty states, and loading states.',
      '3. Career skill: GitHub portfolio, project writeups, and interview storytelling.',
      '4. AI skill: prompt design, embeddings basics, and practical API integration.',
      '5. Proof: ship one project that solves a real user problem end to end.'
    ].join('\n');
  }

  if (text.includes('job') || text.includes('apply')) {
    return [
      'For job matching, compare each role across four checks:',
      '1. Must-have skills you already have.',
      '2. Missing skills you can learn quickly.',
      '3. Projects that prove role fit.',
      '4. Resume keywords that need to be added before applying.',
      '',
      'Apply when you meet about 60-70% of the requirements and can explain how you will close the remaining gap.'
    ].join('\n');
  }

  return [
    'I can help with that. A practical next step is to turn the question into a career action:',
    '1. Define the target role or outcome.',
    '2. List your current evidence: skills, projects, experience, achievements.',
    '3. Identify the gap between the target and your evidence.',
    '4. Create one small deliverable: resume bullet, project section, interview answer, or application plan.',
    '',
    'Tell me your target role and current experience, and I will make the advice more specific.'
  ].join('\n');
}

export default function CareerAIChat() {
  const [messages, setMessages] = useState(openingMessages);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);

  const canSend = input.trim().length > 0 && !loading;

  const conversation = useMemo(
    () => messages.map(({ role, content }) => ({ role, content })),
    [messages]
  );

  const sendMessage = async (messageText = input) => {
    const trimmed = messageText.trim();
    if (!trimmed || loading) return;

    const userMessage = {
      id: `${Date.now()}-user`,
      role: 'user',
      content: trimmed
    };

    setMessages((current) => [...current, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const { data } = await api.post('/chat', {
        message: trimmed,
        messages: [...conversation, userMessage]
      });

      setMessages((current) => [
        ...current,
        {
          id: `${Date.now()}-assistant`,
          role: 'assistant',
          content: data.reply || data.message || buildLocalReply(trimmed)
        }
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          id: `${Date.now()}-assistant`,
          role: 'assistant',
          content: buildLocalReply(trimmed)
        }
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage();
  };

  return (
    <>
      <PageHeader eyebrow="CareerAI Chat" title="Chat with your career copilot">
        Get instant help with resume bullets, ATS keywords, job matching, interview answers, skill plans, and application strategy.
      </PageHeader>

      <div className="grid gap-5 xl:grid-cols-[0.72fr_0.28fr]">
        <section className="panel flex min-h-[680px] flex-col p-0">
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600 text-white">
                <Bot size={20} />
              </span>
              <div>
                <h2 className="font-bold">CareerAI Assistant</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">Resume, jobs, interviews, and skills</p>
              </div>
            </div>
            <span className="hidden items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-brand-700 dark:bg-blue-950 dark:text-blue-200 sm:inline-flex">
              <Sparkles size={16} /> Smart guidance
            </span>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto px-5 py-6">
            {messages.map((message) => (
              <ChatBubble key={message.id} message={message} />
            ))}
            {loading && (
              <div className="flex items-center gap-3 text-sm font-semibold text-slate-500 dark:text-slate-400">
                <Loader2 className="animate-spin" size={18} />
                CareerAI is thinking...
              </div>
            )}
          </div>

          <form className="border-t border-slate-200 p-4 dark:border-slate-800" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-3 sm:flex-row">
              <textarea
                ref={inputRef}
                className="input min-h-14 resize-none"
                placeholder="Ask about your resume, target role, interview answer, or skill roadmap..."
                rows={2}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && !event.shiftKey) {
                    event.preventDefault();
                    sendMessage();
                  }
                }}
              />
              <button className="btn-primary min-w-32" type="submit" disabled={!canSend}>
                <Send size={17} /> Send
              </button>
            </div>
          </form>
        </section>

        <aside className="space-y-5">
          <div className="panel">
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <BriefcaseBusiness size={20} /> Conversation
            </h2>
            <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">Start a conversation from the message box.</p>
          </div>

          <div className="panel">
            <h2 className="text-lg font-bold">Best results</h2>
            <div className="mt-4 space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
              <p>Mention your target role, experience level, and any job description keywords you care about.</p>
              <p>For resume help, paste one section or a few bullets so the assistant can rewrite them clearly.</p>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}

function ChatBubble({ message }) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-brand-700 dark:bg-blue-950 dark:text-blue-200">
          <Bot size={18} />
        </span>
      )}
      <div className={`max-w-3xl rounded-lg px-4 py-3 text-sm leading-6 shadow-sm ${isUser ? 'bg-brand-600 text-white' : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-100'}`}>
        {message.content.split('\n').map((line, index) => (
          <p key={`${message.id}-${index}`} className={index > 0 ? 'mt-2' : ''}>
            {line || '\u00a0'}
          </p>
        ))}
      </div>
      {isUser && (
        <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-200">
          <UserRound size={18} />
        </span>
      )}
    </div>
  );
}
