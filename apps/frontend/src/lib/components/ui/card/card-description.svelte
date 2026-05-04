<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements"
  import { cn } from "$lib/utils.js"

  type $$Props = HTMLAttributes<HTMLParagraphElement>

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<p class={cn("text-muted-foreground text-sm", class名称)} {...$$restProps}>
  <slot />
</p>
