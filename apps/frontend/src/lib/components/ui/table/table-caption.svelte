<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements"
  import { cn } from "$lib/utils.js"

  type $$Props = HTMLAttributes<HTMLTableCaptionElement>

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<caption class={cn("text-muted-foreground mt-4 text-sm", class名称)} {...$$restProps}>
  <slot />
</caption>
