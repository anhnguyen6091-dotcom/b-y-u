export interface MemoryItem {
  id: string;
  scene: 'winter-walk' | 'cocoa-date' | 'christmas-eve' | 'cozy-gift';
  caption: string;
  date: string;
  rotation: number;
}

export interface GiftConfig {
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    ctaLabel: string;
    openedMessage: string;
    openedSubMessage: string;
  };
  loveLetter: {
    sectionTitle: string;
    sectionSubtitle: string;
    envelopeLabel: string;
    salutation: string;
    paragraphs: string[];
    signature: string;
  };
  memories: {
    sectionTitle: string;
    sectionSubtitle: string;
    items: MemoryItem[];
  };
  surprise: {
    triggerLabel: string;
    headline: string;
    subline: string;
    closeLabel: string;
  };
  music: {
    /**
     * Để dùng nhạc MP3 riêng của hai bạn:
     * 1. Chép file .mp3 vào thư mục `public/music/` (ví dụ `public/music/our-song.mp3`)
     * 2. Đổi `mp3Url` thành `'/music/our-song.mp3'`
     * Khi để rỗng `""`, website sẽ tự phát giai điệu hộp nhạc Giáng Sinh ấm áp.
     */
    mp3Url: string;
    title: string;
    artist: string;
  };
  footerNote: string;
}

export const giftConfig: GiftConfig = {
  hero: {
    badge: 'Christmas Love Edition • 25.12',
    title: 'Merry Christmas, My Love ❤️',
    subtitle: 'Giáng Sinh này, điều tuyệt vời nhất của anh chính là em.',
    ctaLabel: 'Mở món quà bí mật 🎁',
    openedMessage: 'Món quà nhỏ mang theo cả trái tim anh ❤️',
    openedSubMessage:
      'Hãy cuộn xuống để mở bức thư tình và ngắm lại những khoảnh khắc dịu dàng nhất của tụi mình nhé!',
  },
  loveLetter: {
    sectionTitle: 'Bức Thư Gửi Em',
    sectionSubtitle: 'Chạm vào phong thư để mở lời chúc Giáng Sinh từ trái tim anh',
    envelopeLabel: 'Gửi người con gái anh thương ❤️',
    salutation: 'Em yêu thương,',
    paragraphs: [
      'Chúc em một mùa Giáng Sinh thật vui vẻ và ấm áp nhé! ❤️',
      'Anh mong rằng mỗi ngày của em đều tràn ngập niềm vui, hạnh phúc và những điều tốt đẹp nhất.',
      'Cảm ơn em vì đã xuất hiện trong cuộc sống của anh. Mong rằng chúng ta sẽ có thêm thật nhiều kỷ niệm đẹp bên nhau.',
      'Merry Christmas, my love! 🎄❤️',
    ],
    signature: 'Mãi thương em, Người luôn ở bên em ❤️',
  },
  memories: {
    sectionTitle: 'Our Sweet Memories',
    sectionSubtitle: 'Từng khung hình nhỏ là một mùa đông ấm áp vì có em bên cạnh',
    items: [
      {
        id: 'memory-1',
        scene: 'winter-walk',
        caption: 'Tay trong tay dưới ánh đèn Noel lấp lánh ✨',
        date: 'Winter Walk',
        rotation: -3,
      },
      {
        id: 'memory-2',
        scene: 'cocoa-date',
        caption: 'Hai tách cacao nóng và nụ cười làm tan chảy mùa đông ☕❤️',
        date: 'Cozy Date',
        rotation: 2.5,
      },
      {
        id: 'memory-3',
        scene: 'christmas-eve',
        caption: 'Cùng ước một điều ước dưới cây thông rực rỡ 🎄',
        date: 'Christmas Eve',
        rotation: -2,
      },
      {
        id: 'memory-4',
        scene: 'cozy-gift',
        caption: 'Khoảnh khắc bình yên nhất là được ở cạnh em 🎁',
        date: 'Forever Us',
        rotation: 3.2,
      },
    ],
  },
  surprise: {
    triggerLabel: 'Em có muốn nhận một điều bất ngờ không? ❤️',
    headline: "You're My Favorite Christmas Gift ❤️",
    subline:
      'Giữa hàng triệu điều lấp lánh của đêm Giáng Sinh, em vẫn là điều kỳ diệu đẹp nhất mà anh từng có.',
    closeLabel: 'Quay lại trang chính',
  },
  music: {
    mp3Url: '',
    title: 'Christmas Love Melody',
    artist: 'Music Box for You',
  },
  footerNote: 'Được tạo bằng tất cả yêu thương dành riêng cho em • Merry Christmas ❤️🎄',
};
