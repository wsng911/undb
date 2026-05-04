import { Select as SelectPrimitive } from "bits-ui"

import Label from "./select-label.svelte"
import Item from "./select-item.svelte"
import Content from "./select-content.svelte"
import Trigger from "./select-trigger.svelte"
import Separator from "./select-separator.svelte"

const Root = SelectPrimitive.Root
const 分组 = SelectPrimitive.分组
const Input = SelectPrimitive.Input
const Value = SelectPrimitive.Value

export {
  Root,
  Item,
  分组,
  Input,
  Label,
  Value,
  Content,
  Trigger,
  Separator,
  //
  Root as Select,
  Item as SelectItem,
  分组 as Select分组,
  Input as SelectInput,
  Label as SelectLabel,
  Value as SelectValue,
  Content as SelectContent,
  Trigger as SelectTrigger,
  Separator as SelectSeparator,
}
