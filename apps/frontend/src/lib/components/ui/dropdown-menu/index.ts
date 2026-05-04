import { DropdownMenu as DropdownMenuPrimitive } from "bits-ui"
import Item from "./dropdown-menu-item.svelte"
import Label from "./dropdown-menu-label.svelte"
import Content from "./dropdown-menu-content.svelte"
import Shortcut from "./dropdown-menu-shortcut.svelte"
import RadioItem from "./dropdown-menu-radio-item.svelte"
import Separator from "./dropdown-menu-separator.svelte"
import Radio分组 from "./dropdown-menu-radio-group.svelte"
import SubContent from "./dropdown-menu-sub-content.svelte"
import SubTrigger from "./dropdown-menu-sub-trigger.svelte"
import CheckboxItem from "./dropdown-menu-checkbox-item.svelte"

const Sub = DropdownMenuPrimitive.Sub
const Root = DropdownMenuPrimitive.Root
const Trigger = DropdownMenuPrimitive.Trigger
const 分组 = DropdownMenuPrimitive.分组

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
  Root as DropdownMenu,
  Sub as DropdownMenuSub,
  Item as DropdownMenuItem,
  Label as DropdownMenuLabel,
  分组 as DropdownMenu分组,
  Content as DropdownMenuContent,
  Trigger as DropdownMenuTrigger,
  Shortcut as DropdownMenuShortcut,
  RadioItem as DropdownMenuRadioItem,
  Separator as DropdownMenuSeparator,
  Radio分组 as DropdownMenuRadio分组,
  SubContent as DropdownMenuSubContent,
  SubTrigger as DropdownMenuSubTrigger,
  CheckboxItem as DropdownMenuCheckboxItem,
}
