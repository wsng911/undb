<script lang="ts">
  import { Dialog as DialogPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = DialogPrimitive.TitleProps

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<DialogPrimitive.Title class={cn("text-lg font-semibold leading-none tracking-tight", class名称)} {...$$restProps}>
  <slot />
</DialogPrimitive.Title>
