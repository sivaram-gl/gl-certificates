import { Avatar } from '@mui/material';

const AVATAR_PALETTE = [
  ['#E3F2FD', '#1565C0'],
  ['#F3E5F5', '#6A1B9A'],
  ['#E8F5E9', '#2E7D32'],
  ['#FFF3E0', '#E65100'],
  ['#FCE4EC', '#AD1457'],
  ['#E0F7FA', '#00838F'],
  ['#F1F8E9', '#558B2F'],
  ['#EDE7F6', '#4527A0'],
] as const;

const initialsFor = (name: string) => {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const avatarColorsFor = (name: string): readonly [string, string] => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  return AVATAR_PALETTE[hash % AVATAR_PALETTE.length];
};

export const LearnerAvatar = ({ name, size = 28 }: { name: string; size?: number }) => {
  const [bg, fg] = avatarColorsFor(name);
  return (
    <Avatar
      sx={{
        width: size,
        height: size,
        bgcolor: bg,
        color: fg,
        fontSize: size <= 28 ? 11 : 14,
        fontWeight: 700,
        flexShrink: 0,
      }}
    >
      {initialsFor(name)}
    </Avatar>
  );
};
