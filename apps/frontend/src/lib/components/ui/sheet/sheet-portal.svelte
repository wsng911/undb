<script lang="ts">
  import { Dialog as SheetPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = SheetPrimitive.PortalProps

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<SheetPrimitive.Portal class={cn(class名称)} {...$$restProps}>
  <slot />
</SheetPrimitive.Portal>
