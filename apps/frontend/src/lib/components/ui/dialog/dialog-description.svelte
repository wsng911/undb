<script lang="ts">
  import { Dialog as DialogPrimitive } from "bits-ui"
  import { cn } from "$lib/utils.js"

  type $$Props = DialogPrimitive.描述Props

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<DialogPrimitive.描述 class={cn("text-muted-foreground text-sm", class名称)} {...$$restProps}>
  <slot />
</DialogPrimitive.描述>
