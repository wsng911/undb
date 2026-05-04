<script lang="ts">
  import type { HTMLThAttributes } from "svelte/elements"
  import { cn } from "$lib/utils.js"

  type $$Props = HTMLThAttributes

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<th
  class={cn(
    "text-muted-foreground h-10 px-2 text-left align-middle font-medium [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
    class名称,
  )}
  {...$$restProps}
>
  <slot />
</th>
