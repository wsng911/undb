import { Menubar as MenubarPrimitive } from "bits-ui"

import Root from "./menubar.svelte"
import CheckboxItem from "./menubar-checkbox-item.svelte"
import Content from "./menubar-content.svelte"
import Item from "./menubar-item.svelte"
import Label from "./menubar-label.svelte"
import RadioItem from "./menubar-radio-item.svelte"
import Separator from "./menubar-separator.svelte"
import Shortcut from "./menubar-shortcut.svelte"
import SubContent from "./menubar-sub-content.svelte"
import SubTrigger from "./menubar-sub-trigger.svelte"
import Trigger from "./menubar-trigger.svelte"

const Menu = MenubarPrimitive.Menu
const 分组 = MenubarPrimitive.分组
const Sub = MenubarPrimitive.Sub
const Radio分组 = MenubarPrimitive.Radio分组

export {
  Root,
  CheckboxItem,
  Content,
  Item,
  Label,
  RadioItem,
  Separator,
  Shortcut,
  SubContent,
  SubTrigger,
  Trigger,
  Menu,
  分组,
  Sub,
  Radio分组,
  //
  Root as Menubar,
  CheckboxItem as MenubarCheckboxItem,
  Content as MenubarContent,
  Item as MenubarItem,
  Label as MenubarLabel,
  RadioItem as MenubarRadioItem,
  Separator as MenubarSeparator,
  Shortcut as MenubarShortcut,
  SubContent as MenubarSubContent,
  SubTrigger as MenubarSubTrigger,
  Trigger as MenubarTrigger,
  Menu as MenubarMenu,
  分组 as Menubar分组,
  Sub as MenubarSub,
  Radio分组 as MenubarRadio分组,
}
