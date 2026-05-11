import { lazy } from 'react';
import NewMessage from './NewMessage';

const CustomIcon = lazy(() => import('./CustomIcon'));
const Empty = lazy(() => import('./Empty'));
const IconCopy = lazy(() => import('./IconCopy'));
const NewAlert = lazy(() => import('./NewAlert'));
const NewTag = lazy(() => import('./NewTag'));
const Prompt = lazy(() => import('./Prompt'));
const SearchHead = lazy(() => import('./SearchHead'));
const SvgIcon = lazy(() => import('./SvgIcon'));
const TinyMce = lazy(() => import('./TinyMce'));
const Title = lazy(() => import('./Title'));

export {
  CustomIcon,
  Empty,
  IconCopy,
  NewAlert,
  NewMessage,
  NewTag,
  Prompt,
  SearchHead,
  SvgIcon,
  TinyMce,
  Title,
};
