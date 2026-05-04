<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements"
  import { cn } from "$lib/utils.js"

  type $$Props = HTMLAttributes<HTMLDivElement>

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<div class={cn("mt-4 flex flex-col space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0", class名称)} {...$$restProps}>
  <slot />
</div>
