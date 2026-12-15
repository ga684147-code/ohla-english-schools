import { routes } from "./routes";
import {
  campusMenu,
  iconMenus,
  programMenu,
  type MenuLink,
  type MenuPanelKey,
} from "@/data/menus";
export type NavigationItem = MenuLink & {
  panel?: MenuPanelKey;
  children?: MenuLink[];
};
export const navigation: NavigationItem[] = [
  { label: "Home", href: routes.home },
  {
    label: "Programs",
    href: "/#programs",
    panel: "programs",
    children: [
      { label: "Take a Free Test", href: routes.levelTest },
      ...programMenu.groups.flatMap((g) => [
        ...(g.href ? [{ label: g.title, href: g.href }] : []),
        ...g.links,
      ]),
    ],
  },
  {
    label: "Campuses",
    href: routes.campuses,
    panel: "campuses",
    children: campusMenu,
  },
  {
    label: "Youth Camps",
    href: routes.youthCamp,
    panel: "youth",
    children: iconMenus.youth,
  },
  {
    label: "Study Online",
    href: routes.studyOnline,
    panel: "online",
    children: iconMenus.online,
  },
  {
    label: "Student Information",
    href: routes.internationalStudents,
    panel: "students",
    children: iconMenus.students,
  },
  { label: "Blog", href: routes.blog },
];
