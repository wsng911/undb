<script lang="ts">
  import { Command as CommandPrimitive } from "cmdk-sv"
  import { cn } from "$lib/utils.js"

  type $$Props = CommandPrimitive.ItemProps

  export let asChild = false

  let class名称: string | undefined | null = undefined
  export { class名称 as class }
</script>

<CommandPrimitive.Item
  {asChild}
  class={cn(
    "aria-selected:bg-accent aria-selected:text-accent-foreground relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
    class名称,
  )}
  {...$$restProps}
  let:action
  let:attrs
>
  <slot {action} {attrs} />
</CommandPrimitive.Item>
