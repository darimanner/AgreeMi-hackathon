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
