<script lang="ts">
  import { AlertDialog as AlertDialogPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = AlertDialogPrimitive.TitleProps

  let class名称: $$Props["class"] = undefined
  export let level: $$Props["level"] = "h3"
  export { class名称 as class }
</script>

<AlertDialogPrimitive.Title class={cn("text-lg font-semibold", class名称)} {level} {...$$restProps}>
  <slot />
</AlertDialogPrimitive.Title>
