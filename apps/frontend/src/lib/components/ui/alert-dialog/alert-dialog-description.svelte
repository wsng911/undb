<script lang="ts">
  import { AlertDialog as AlertDialogPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = AlertDialogPrimitive.描述Props

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<AlertDialogPrimitive.描述 class={cn("text-muted-foreground text-sm", class名称)} {...$$restProps}>
  <slot />
</AlertDialogPrimitive.描述>
