import { Drawer as DrawerPrimitive } from "vaul-svelte"

import Root from "./drawer.svelte"
import Content from "./drawer-content.svelte"
import 描述 from "./drawer-description.svelte"
import Overlay from "./drawer-overlay.svelte"
import Footer from "./drawer-footer.svelte"
import Header from "./drawer-header.svelte"
import Title from "./drawer-title.svelte"
import NestedRoot from "./drawer-nested.svelte"

const Trigger = DrawerPrimitive.Trigger
const Portal = DrawerPrimitive.Portal
const 关闭 = DrawerPrimitive.关闭

export {
  Root,
  NestedRoot,
  Content,
  描述,
  Overlay,
  Footer,
  Header,
  Title,
  Trigger,
  Portal,
  关闭,
  //
  Root as Drawer,
  NestedRoot as DrawerNestedRoot,
  Content as DrawerContent,
  描述 as Drawer描述,
  Overlay as DrawerOverlay,
  Footer as DrawerFooter,
  Header as DrawerHeader,
  Title as DrawerTitle,
  Trigger as DrawerTrigger,
  Portal as DrawerPortal,
  关闭 as Drawer关闭,
}
