import React from 'react';
import type { UserProfileCardProps } from '../types';

function getInitials(name: string) {
  // Simple, safe initials fallback (e.g., "John Doe" -> "JD")
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map(part => part[0]?.toUpperCase() ?? '')
    .join('') || 'U';
}

export const UserProfileCard: React.FC<UserProfileCardProps> = ({
  user,
  showEmail = false,
  showRole = false,
  onEdit,
  children,
}) => {
  const { name, email, role, avatarUrl, id } = user;

  return (
  <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
    <div className="flex items-start gap-4">
      {/* Avatar */}
      {avatarUrl ? (
        <img
          src={avatarUrl}
          alt={`${name}'s avatar`}
          className="size-16 shrink-0 rounded-full object-cover ring-2 ring-gray-200 transition group-hover:ring-blue-300"
        />
      ) : (
        <div
          aria-label="avatar placeholder"
          className="size-16 shrink-0 rounded-full border border-gray-200 bg-gray-100 text-gray-700 ring-2 ring-gray-200 transition group-hover:ring-blue-300 flex items-center justify-center font-semibold"
        >
          {getInitials(name)}
        </div>
      )}

      {/* Text block */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h2 className="truncate text-lg font-semibold text-gray-900">{name}</h2>
          {showRole && (
            <span className="inline-flex items-center rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-700">
              {role}
            </span>
          )}
        </div>

        {showEmail && (
          <div className="mt-1 flex items-center gap-2 text-sm text-gray-600">
            {/* mail icon */}
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4">
              <path
                fill="currentColor"
                d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 2v.01L12 12 4 6.01V6h16ZM4 18V8l8 6 8-6v10H4Z"
              />
            </svg>
            <span className="break-all">{email}</span>
          </div>
        )}

        {children && (
          <div className="mt-3 rounded-lg border border-gray-100 bg-gray-50 p-3 text-sm text-gray-600">
            {children}
          </div>
        )}

        {onEdit && (
          <div className="mt-4">
            <button
              type="button"
              onClick={() => onEdit(id)}
              className="inline-flex items-center gap-1 rounded-md border border-blue-500 px-3 py-1.5 text-sm font-medium text-blue-600 transition hover:bg-blue-50 active:bg-blue-100"
            >
              {/* pencil icon */}
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4">
                <path
                  fill="currentColor"
                  d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25Zm15.71-9.46a1 1 0 0 0 0-1.41l-1.59-1.59a1 1 0 0 0-1.41 0l-1.13 1.13 3.75 3.75 1.38-1.38Z"
                />
              </svg>
              Edit Profile
            </button>
          </div>
        )}
      </div>
    </div>

    {/* subtle gradient accent on hover */}
    <div className="pointer-events-none absolute inset-x-0 -bottom-16 h-24 bg-gradient-to-t from-blue-50 opacity-0 transition group-hover:opacity-100" />
  </div>
);

};
