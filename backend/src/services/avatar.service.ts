const DEFAULT_AV_DIR = '/app/src/assets/default_avatars';
const CUSTOM_AV_DIR = '/quickserve-data/avatars';

export class AvatarService {
  public static allocateRandAvatar() {
    // 9 avatars in total, so [0, 8]
    const randomNum = Math.round(Math.random() * 8);
    return `${DEFAULT_AV_DIR}/ava${randomNum}.png`;
  }
}
