<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements"
  import { cn } from "$lib/utils.js"

  type $$Props = HTMLAttributes<HTMLSpanElement>

  let class名称: string | undefined | null = undefined
  export { class名称 as class }
</script>

<span class={cn("text-muted-foreground ml-auto text-xs tracking-widest", class名称)} {...$$restProps}>
  <slot />
</span>
