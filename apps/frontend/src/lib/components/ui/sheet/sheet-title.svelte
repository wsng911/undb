<script lang="ts">
  import { Dialog as SheetPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = SheetPrimitive.TitleProps

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<SheetPrimitive.Title class={cn("text-foreground text-lg font-semibold", class名称)} {...$$restProps}>
  <slot />
</SheetPrimitive.Title>
