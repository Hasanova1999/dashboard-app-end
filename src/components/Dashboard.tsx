import { useState } from 'react';
import useUsers from '../hooks/useUsers';
import usePosts from '../hooks/usePosts';
import useSearch from '../hooks/useSearch';
import SearchBar from './SearchBar';
import UserCard from './UserCard';
import PostCard from './PostCard';
import ErrorMessage from './ErrorMessage';
import LoadingSkeleton from './LoadingSkeleton';

function Dashboard() {
  const { users, loading: usersLoading, error: usersError, refetch: refetchUsers } = useUsers();
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const { posts, loading: postsLoading, error: postsError, refetch: refetchPosts } = usePosts(
    selectedUserId ?? undefined
  );

  const { query, setQuery, filtered: filteredUsers, isSearching } = useSearch(users, [
    'name',
    'email',
    'username',
  ]);

  const handleSelectUser = (id: number) => {
    setSelectedUserId(id === selectedUserId ? null : id);
  };

  const selectedUser = users.find((u) => u.id === selectedUserId);

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-left">
          <h1 className="dashboard-title">
            <span className="title-icon">📊</span> Dashboard
          </h1>
          <p className="dashboard-subtitle">API Integration & Custom Hooks — Mini Project</p>
        </div>
        <div className="header-stats">
          <div className="stat-badge">
            <span className="stat-icon">👥</span>
            <span className="stat-value">{users.length}</span>
            <span className="stat-label">Users</span>
          </div>
          <div className="stat-badge">
            <span className="stat-icon">📝</span>
            <span className="stat-value">{posts.length}</span>
            <span className="stat-label">Posts</span>
          </div>
        </div>
      </header>

      {/* Search */}
      <SearchBar query={query} onSearch={setQuery} isSearching={isSearching} />

      {/* Main Grid */}
      <div className="dashboard-grid">
        {/* Users Panel */}
        <div className="panel users-panel">
          <div className="panel-header">
            <h2 className="panel-title">👥 İstifadəçilər</h2>
            <span className="panel-count">{filteredUsers.length} nəfər</span>
          </div>

          {usersError && <ErrorMessage message={usersError} onRetry={refetchUsers} />}

          {usersLoading ? (
            <LoadingSkeleton count={5} />
          ) : (
            <div className="users-list">
              {filteredUsers.length === 0 ? (
                <p className="empty-text">Nəticə tapılmadı</p>
              ) : (
                filteredUsers.map((user) => (
                  <UserCard
                    key={user.id}
                    user={user}
                    isSelected={user.id === selectedUserId}
                    onSelect={handleSelectUser}
                  />
                ))
              )}
            </div>
          )}
        </div>

        {/* Posts Panel */}
        <div className="panel posts-panel">
          <div className="panel-header">
            <h2 className="panel-title">
              📝 {selectedUser ? `${selectedUser.name} — Postlar` : 'Bütün Postlar'}
            </h2>
            <span className="panel-count">{posts.length} post</span>
          </div>

          {postsError && <ErrorMessage message={postsError} onRetry={refetchPosts} />}

          {postsLoading ? (
            <LoadingSkeleton count={4} />
          ) : (
            <div className="posts-list">
              {posts.length === 0 ? (
                <p className="empty-text">Post tapılmadı</p>
              ) : (
                posts.map((post) => <PostCard key={post.id} post={post} />)
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
