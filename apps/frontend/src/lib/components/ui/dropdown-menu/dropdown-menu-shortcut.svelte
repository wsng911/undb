<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements"
  import { cn } from "$lib/utils.js"

  type $$Props = HTMLAttributes<HTMLSpanElement>

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<span class={cn("ml-auto text-xs tracking-widest opacity-60", class名称)} {...$$restProps}>
  <slot />
</span>
