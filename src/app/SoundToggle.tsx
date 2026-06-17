import { Volume2, VolumeX } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useNotificationDelivery } from '@/features/notifications/system/NotificationDeliveryProvider';
import { IconButton } from '@/shared/ui/IconButton/IconButton';
import { Tooltip } from '@/shared/ui/Tooltip/Tooltip';

export function SoundToggle() {
  const { soundEnabled, toggleSound } = useNotificationDelivery();
  const { t } = useTranslation('common');
  const label = soundEnabled ? t('sound.mute') : t('sound.unmute');

  return (
    <Tooltip label={label}>
      <IconButton label={label} aria-pressed={soundEnabled} onClick={toggleSound}>
        {soundEnabled ? <Volume2 /> : <VolumeX />}
      </IconButton>
    </Tooltip>
  );
}
