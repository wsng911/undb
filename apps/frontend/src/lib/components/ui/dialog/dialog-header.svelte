<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements"
  import { cn } from "$lib/utils.js"

  type $$Props = HTMLAttributes<HTMLDivElement>

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<div class={cn("flex flex-col space-y-1.5 text-center sm:text-left", class名称)} {...$$restProps} on:dblclick>
  <slot />
</div>
