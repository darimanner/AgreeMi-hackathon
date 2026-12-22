import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppStore } from '../app/store';
import { demoRoom, demoUsers } from '../demo/data';
import type { User } from '../shared/types';
import { ChatPage } from './ChatPage';

const VIEWS: { role: User['role']; label: string }[] = [
  { role: 'developer', label: 'Developer' },
  { role: 'client', label: 'Client' },
];

const findMessageId = (prefix: string) => demoRoom.messages.find(m => m.content.startsWith(prefix))?.id;

const COMMAND_RESULTS = [
  { command: '/analyze', title: 'AI review of the document: score and findings by severity', id: findMessageId('**Analysis complete**') },
  { command: '/diff', title: 'What changed between two analysis versions', id: findMessageId('**Diff v') },
  { command: '/summary', title: 'TODO list from the latest analysis', id: findMessageId('### Executive Summary') },
  { command: '/update', title: 'Short status summary of the recent messages', id: demoRoom.messages.find(m => m.role === 'system')?.id },
];

const scrollToMessage = (id?: string) =>
  document.getElementById(`msg-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });

export const DemoPage: React.FC = () => {
  const [view, setView] = useState<User['role']>('developer');
  const isAuthenticated = useAppStore(s => s.isAuthenticated);

  return (
    <ChatPage
      demo={{
        room: demoRoom,
        user: demoUsers[view],
        headerSlot: (
          <div className="demo-controls">
            <span className="badge badge-lime">Demo</span>
            <div className="demo-toggle" role="group" aria-label="View as">
              {VIEWS.map(({ role, label }) => (
                <button key={role} type="button" aria-pressed={view === role} onClick={() => setView(role)}>
                  {label}
                </button>
              ))}
            </div>
          </div>
        ),
        footer: (
          <div className="demo-footer text-sm text-muted">
            <div className="demo-commands" role="group" aria-labelledby="demo-commands-label">
              <span id="demo-commands-label">Jump to a command result</span>
              {COMMAND_RESULTS.map(({ command, title, id }) => (
                <button key={command} type="button" className="cmd-suggestion" title={title} onClick={() => scrollToMessage(id)}>
                  {command}
                </button>
              ))}
            </div>
            <span>View only. This is a demo project.</span>
            {isAuthenticated ? (
              // Full reload: chats are not loaded while /demo is open.
              <Link to="/" reloadDocument>Back to my chats</Link>
            ) : (
              <Link to="/register">Create your own</Link>
            )}
          </div>
        ),
      }}
    />
  );
};
