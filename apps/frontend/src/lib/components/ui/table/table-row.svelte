<script lang="ts">
  import type { HTMLAttributes } from "svelte/elements"
  import { cn } from "$lib/utils.js"

  type $$Props = HTMLAttributes<HTMLTableRowElement> & {
    "data-state"?: unknown
  }

  let class名称: $$Props["class"] = undefined
  export { class名称 as class }
</script>

<tr
  class={cn("hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors", class名称)}
  {...$$restProps}
  on:click
  on:keydown
>
  <slot />
</tr>
