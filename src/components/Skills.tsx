import { skills } from '../content/skills';
import { useLang } from '../i18n';
import Icon, { Logo, type IconName } from './Icon';

// Same order as the groups in content/skills.ts
const fallback: IconName[] = ['code', 'server', 'database', 'check', 'tool'];
// Near-black or deep-blue logos would vanish on the dark theme, so they follow the text colour.
const monochrome = ['000000', '005FAD', '663399'];

export default function Skills() {
  const { l } = useLang();

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-1">
      {skills.map((skill, index) => (
        <div key={skill.group.en}>
          <h3 className="mb-3 text-sm">{l(skill.group)}</h3>
          <ul className="grid grid-cols-4 gap-2">
            {skill.items.map((item) => {
              const name = typeof item.name === 'string' ? item.name : l(item.name);
              return (
                <li
                  key={name}
                  className="flex flex-col items-center gap-1.5 rounded-xl p-2 text-center text-xs leading-tight transition hover:-translate-y-1 hover:bg-tint"
                >
                  {item.logo ? (
                    <Logo
                      path={item.logo.path}
                      color={monochrome.includes(item.logo.hex) ? undefined : `#${item.logo.hex}`}
                    />
                  ) : (
                    <Icon name={fallback[index]} className="size-8 text-primary" />
                  )}
                  {name}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
