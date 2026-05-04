import { Popover as PopoverPrimitive } from "bits-ui"
import Content from "./popover-content.svelte"
const Root = PopoverPrimitive.Root
const Trigger = PopoverPrimitive.Trigger
const 关闭 = PopoverPrimitive.关闭

export {
  Root,
  Content,
  Trigger,
  关闭,
  //
  Root as Popover,
  Content as PopoverContent,
  Trigger as PopoverTrigger,
  关闭 as Popover关闭,
}
