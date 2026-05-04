<script lang="ts">
  import type { HTMLTableAttributes } from "svelte/elements"
  import { cn } from "$lib/utils.js"

  type $$Props = HTMLTableAttributes

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<table class={cn("w-full caption-bottom text-sm", class名称)} {...$$restProps}>
  <slot />
</table>
