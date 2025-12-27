import MaterialIcons from '@expo/vector-icons/MaterialIcons';

const MAPPING = {
  'house.fill': 'home',
  'paperplane.fill': 'send',
  'account_circle': 'account-circle',
  'chevron.left.forwardslash.chevron.right': 'code',
  'chevron.right': 'chevron-right',
  'photo-camera': 'photo-camera',
  'mic.fill': 'mic',
  'folder.fill': 'folder',
  'photo.fill': 'photo',
  'person.2.fill': 'person',
  'phone': 'phone',
  'phone.fill': 'call',
  'message.fill': 'message',
  'email': 'email',
  'settings.fill': 'settings',
  'equalizer': 'graphic-eq',
  'lightning': 'bolt',
  'menu': 'menu',
  'add': 'add',
  'profile': 'account-circle',
};

export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}) {
  return (
    <MaterialIcons
      color={color}
      size={size}
      name={MAPPING[name]}
      style={style}
    />
  );
}

