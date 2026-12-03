import { siGithub } from 'simple-icons';
import { profile } from '../content/profile';
import Icon, { Logo } from './Icon';

export default function SocialLinks() {
  return (
    <div className="flex gap-3">
      <a
        className="badge-icon hover:ring-2 hover:ring-accent"
        href={profile.github}
        aria-label="GitHub"
      >
        <Logo path={siGithub.path} className="size-5" />
      </a>
      <a
        className="badge-icon hover:ring-2 hover:ring-accent"
        href={profile.linkedin}
        aria-label="LinkedIn"
      >
        <Icon name="linkedin" />
      </a>
    </div>
  );
}
