import './UserProfile.scss';

function UserProfile(props: any) {
  const user: any = props.user;
  const initials: any =
    user?.initials ||
    user?.name
      ?.split(' ')
      .filter(Boolean)
      .map((namePart: any) => namePart.charAt(0).toUpperCase())
      .join('')
      .slice(0, 2) ||
    'U';

  if (!user) {
    return <div className="user-profile">No user data available.</div>;
  }

  return (
    <div className="user-profile">
      <div className="profile-header">
        <div className="avatar">{initials}</div>
        <div className="profile-info">
          <div className="name">{user.name}</div>
          <div className="role">{user.username || '@g.law'}</div>
          {user.role === 'admin' && <span className="admin-badge">Admin</span>}
        </div>
      </div>

      {user.stats && (
        <div className="profile-stats">
          <div className="stat">
            <div className="stat-value">{user.stats.projects}</div>
            <div className="stat-label">Projects</div>
          </div>
          <div className="stat">
            <div className="stat-value">{user.stats.tasksCompleted}</div>
            <div className="stat-label">Tasks Done</div>
          </div>
          <div className="stat">
            <div className="stat-value">{user.stats.hoursLogged}</div>
            <div className="stat-label">Hours</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserProfile;
