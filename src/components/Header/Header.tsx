import { useState } from 'react';
import UserProfile from '../UserProfile/UserProfile';
import './Header.scss';

function Header(props: any) {
  const user: any = props.user;
  const [isProfileOpen, setIsProfileOpen] = useState<any>(false);

  const initials: any =
    user?.initials ||
    user?.name
      ?.split(' ')
      .filter(Boolean)
      .map((namePart: any) => namePart.charAt(0).toUpperCase())
      .join('')
      .slice(0, 2) ||
    'U';

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">TeamPulse</div>

        {user && (
          <div className="profile-menu">
            <button
              className="user-greeting"
              type="button"
              onClick={() => setIsProfileOpen(!isProfileOpen)}
            >
              <span className="avatar-small">{initials}</span>
              <span>{user.name}</span>
            </button>
            {isProfileOpen && (
              <div className="profile-dropdown">
                <UserProfile user={user} />
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}

export default Header;
