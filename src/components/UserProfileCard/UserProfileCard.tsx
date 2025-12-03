import React from 'react';
import { UserProfileCardProps } from '../../types';

export const UserProfileCard: React.FC<UserProfileCardProps> = ({
  user,
  showEmail = false,
  showRole = false,
  onEdit,
  children
}) => {
  return (
    <div className="p-4 border rounded shadow-sm">
      <div className="flex items-center gap-4">
        {user.avatarUrl ? (
          <img src={user.avatarUrl} alt={`${user.name} avatar`} className="w-12 h-12 rounded-full" />
        ) : (
          <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">{user.name.charAt(0)}</div>
        )}
        <div className="flex-1">
          <div className="font-semibold">{user.name}</div>
          {showEmail && <div className="text-sm text-gray-600">{user.email}</div>}
          {showRole && <div className="text-sm text-gray-500 italic">{user.role}</div>}
        </div>
        {onEdit && (
          <button onClick={() => onEdit(user.id)} className="text-sm underline">
            Edit
          </button>
        )}
      </div>
      {children && <div className="mt-2">{children}</div>}
    </div>
  );
};
export default UserProfileCard;
