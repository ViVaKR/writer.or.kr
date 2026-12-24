import { LayoutType } from "@core/types/layout.type";
import { ThemeType } from "@core/types/theme.type";

export interface IOutletData {
  layout: LayoutType;
  title?: string;
  ko?: string;
  hj?: string;
  en?: string;
  theme?: ThemeType;
  textColor?: string;
  showLeft?: boolean;
  showHeader?: boolean;
  showFooter?: boolean;
  meta?: {
    description?: string;
    keywords?: string;
    ogImage?: string;
  }

  /** 배경 설정: 이미지 경로를 직접 넘겨서 배경을 바꾸고 싶을 때 */
  backgroundImage?: string;

  /** 페이지별 배경 */
  background?: {
    color?: string;
    image?: string;
    blur?: boolean;
  }

  /** 플로팅 버튼 (글쓰기, 스크롤탑 등) */
  fab?: {
    show: boolean;
    icon?: string;
    action?: 'scroll-top' | 'create' | 'share'
  }

  /** 하단 탭바 표시 여부 (모바일) */
  showTabBar?: boolean;

  /** 2. 뒤로가기 버튼 표시 */
  showBackButton?: boolean;

  /** 3. 스크롤 모드: 특정 페이지는 스크롤 없이 고정하고 싶을 때 (예: 지도, 풀스크린 갤러리) */
  scrollable?: boolean;

  /** 4. 컨테이너 너비: 'narrow'(독서용), 'wide'(목록용), 'full' 등으로 본문 폭 조절 */
  contentWidth?: 'narrow' | 'standard' | 'wide' | 'full';

  /** 5. 애니메이션 타입: 페이지마다 전환 효과를 다르게 주고 싶을 때 (slide, fade, zoom) */
  animation?: 'default' | 'slide' | 'zoom' | 'fade' | 'none';
  icon?: string;
}
