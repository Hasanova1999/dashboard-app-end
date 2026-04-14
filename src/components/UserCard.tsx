import type { User } from '../api/types';

interface UserCardProps {
  user: User;
  isSelected: boolean;
  onSelect: (id: number) => void;
}

function UserCard({ user, isSelected, onSelect }: UserCardProps) {
  return (
    <div
      className={`user-card ${isSelected ? 'selected' : ''}`}
      onClick={() => onSelect(user.id)}
    >
      <div className="user-avatar">
        {user.name.charAt(0).toUpperCase()}
      </div>
      <div className="user-info">
        <h3 className="user-name">{user.name}</h3>
        <p className="user-email">📧 {user.email}</p>
        <p className="user-company">🏢 {user.company.name}</p>
      </div>
      {isSelected && <span className="selected-badge">✓</span>}
    </div>
  );
}

export default UserCard;
