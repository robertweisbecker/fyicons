import {
  IconChatSparkles,
  IconCode,
  IconFilesTilt,
  IconHeadphones,
  IconPenTool,
  IconThumbsUp,
} from 'fyicons';

export const desktopApps = [
  {
    id: 'design',
    name: 'Design',
    Icon: IconPenTool,
  },
  {
    id: 'files',
    name: 'Files',
    Icon: IconFilesTilt,
  },
  {
    id: 'code',
    name: 'Code',
    Icon: IconCode,
  },
  {
    id: 'agents',
    name: 'Chat',
    Icon: IconChatSparkles,
  },
  {
    id: 'social',
    name: 'Social',
    Icon: IconThumbsUp,
  },
  {
    id: 'music',
    name: 'Media',
    Icon: IconHeadphones,
  },
] as const;
