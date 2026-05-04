import { ContextMenu as ContextMenuPrimitive } from "bits-ui"

import Item from "./context-menu-item.svelte"
import Label from "./context-menu-label.svelte"
import Content from "./context-menu-content.svelte"
import Shortcut from "./context-menu-shortcut.svelte"
import RadioItem from "./context-menu-radio-item.svelte"
import Separator from "./context-menu-separator.svelte"
import Radio分组 from "./context-menu-radio-group.svelte"
import SubContent from "./context-menu-sub-content.svelte"
import SubTrigger from "./context-menu-sub-trigger.svelte"
import CheckboxItem from "./context-menu-checkbox-item.svelte"

const Sub = ContextMenuPrimitive.Sub
const Root = ContextMenuPrimitive.Root
const Trigger = ContextMenuPrimitive.Trigger
const 分组 = ContextMenuPrimitive.分组

export {
  Sub,
  Root,
  Item,
  Label,
  分组,
  Trigger,
  Content,
  Shortcut,
  Separator,
  RadioItem,
  SubContent,
  SubTrigger,
  Radio分组,
  CheckboxItem,
  //
  Root as ContextMenu,
  Sub as ContextMenuSub,
  Item as ContextMenuItem,
  Label as ContextMenuLabel,
  分组 as ContextMenu分组,
  Content as ContextMenuContent,
  Trigger as ContextMenuTrigger,
  Shortcut as ContextMenuShortcut,
  RadioItem as ContextMenuRadioItem,
  Separator as ContextMenuSeparator,
  Radio分组 as ContextMenuRadio分组,
  SubContent as ContextMenuSubContent,
  SubTrigger as ContextMenuSubTrigger,
  CheckboxItem as ContextMenuCheckboxItem,
}
