<script lang="ts">
  import { ContextMenu as ContextMenuPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = ContextMenuPrimitive.LabelProps & {
    inset?: boolean
  }

  let class名称: $$Props["class"] = undefined
  export let inset: $$Props["inset"] = undefined
  export { class名称 as class }
</script>

<ContextMenuPrimitive.Label
  class={cn("text-foreground px-2 py-1.5 text-sm font-semibold", inset && "pl-8", class名称)}
  {...$$restProps}
>
  <slot />
</ContextMenuPrimitive.Label>
