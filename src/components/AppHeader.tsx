import React from 'react';
import type { NavigationTab, StudentProfile } from '../types';
import { Icon } from './Icon';

interface AppHeaderProps {
  profile: StudentProfile;
  stars: number;
  streak: number;
  activeTab: NavigationTab;
  onOpenProfile: () => void;
  onOpenMap: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  profile,
  stars,
  streak,
  activeTab,
  onOpenProfile,
  onOpenMap
}) => {
  const initials = profile.fullName
    .trim()
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join('');

  return (
    <header className="doa-header">
      <div className="doa-header-left">
        <button
          type="button"
          className={`doa-header-avatar ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={onOpenProfile}
          aria-label="Öğrenci profiline git"
          aria-current={activeTab === 'profile' ? 'page' : undefined}
        >
          {initials ? (
            <span className="doa-avatar-initials">{initials}</span>
          ) : (
            <div className="doa-avatar-icon">
              <Icon name="user" size={18} />
            </div>
          )}
        </button>

        <button
          type="button"
          className={`doa-header-map-btn ${activeTab === 'map' ? 'active' : ''}`}
          onClick={onOpenMap}
          aria-label="Kampüs atık haritasına git"
          aria-current={activeTab === 'map' ? 'page' : undefined}
        >
          <Icon name="map-pin" size={18} />
        </button>
      </div>

      <div className="doa-header-brand">
        <div className="doa-brand-iris">
          <Icon name="leaf" size={16} />
        </div>
        <span className="doa-brand-title">yeşil adım</span>
      </div>

      <div className="doa-header-right">
        <div className="doa-header-streak" aria-label="Günlük Seri">
          <Icon name="spark" size={14} />
          <span>{streak} Gün</span>
        </div>
        <div className="doa-header-pill" aria-label="Yıldız Sayısı">
          <Icon name="star" size={14} className="star-accent" />
          <span>{stars}</span>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;

