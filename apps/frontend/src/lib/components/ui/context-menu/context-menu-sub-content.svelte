<script lang="ts">
  import { ContextMenu as ContextMenuPrimitive } from "bits-ui"
  import { cn, flyAndScale } from "$lib/utils.js"

  type $$Props = ContextMenuPrimitive.SubContentProps

  let class名称: $$Props["class"] = undefined
  export let transition: $$Props["transition"] = flyAndScale
  export let transitionConfig: $$Props["transitionConfig"] = undefined
  export { class名称 as class }
</script>

<ContextMenuPrimitive.SubContent
  {transition}
  {transitionConfig}
  class={cn(
    "bg-popover text-popover-foreground z-50 min-w-[8rem] rounded-md border p-1 shadow-lg focus:outline-none",
    class名称,
  )}
  {...$$restProps}
  on:keydown
  on:focusout
  on:pointermove
>
  <slot />
</ContextMenuPrimitive.SubContent>
