<script lang="ts">
  import { ContextMenu as ContextMenuPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = ContextMenuPrimitive.SeparatorProps

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<ContextMenuPrimitive.Separator class={cn("bg-border -mx-1 my-1 h-px", class名称)} {...$$restProps} />
